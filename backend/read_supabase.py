#!/usr/bin/env python3
"""FastAPI service for exposing Supabase tables and their data."""

from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any, Dict, List, Optional
import urllib.error
import urllib.parse
import urllib.request

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse


def load_env(path: Path) -> None:
    """Populate ``os.environ`` with key/value pairs from a ``.env`` file."""

    if not path.is_file():
        return

    with path.open("r", encoding="utf-8") as file_obj:
        for line in file_obj:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if "=" not in line:
                continue
            key, value = line.split("=", 1)
            key = key.strip()
            value = value.strip().strip('"').strip("'")
            os.environ.setdefault(key, value)


# Load .env.local from the backend directory
BACKEND_DIR = Path(__file__).resolve().parent
load_env(BACKEND_DIR / ".env.local")

# Also try project root .env as fallback
PROJECT_ROOT = Path(__file__).resolve().parents[1]
load_env(PROJECT_ROOT / ".env")

# Support both uppercase and lowercase environment variable names
SUPABASE_URL = (
    os.environ.get("SUPABASE_URL") or 
    os.environ.get("supabase_url") or 
    ""
).rstrip("/")

SUPABASE_ANON_KEY = (
    os.environ.get("SUPABASE_ANON_KEY") or 
    os.environ.get("supabase_anon_key") or 
    ""
)

SUPABASE_SERVICE_ROLE_KEY = (
    os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or 
    os.environ.get("SUPABASE_SERVICE_VARIABLE") or 
    os.environ.get("supabase_service_varibale") or  # Handle typo in .env.local
    os.environ.get("supabase_service_variable") or 
    ""
)


def supabase_request(path: str, params: str = "") -> Any:
    """Execute an HTTP GET request against the Supabase REST API."""

    if not SUPABASE_URL:
        raise RuntimeError("SUPABASE_URL is not configured")
    if not SUPABASE_ANON_KEY or not SUPABASE_SERVICE_ROLE_KEY:
        raise RuntimeError("Supabase credentials are not configured")

    url = f"{SUPABASE_URL}/rest/v1{path}{params}"
    req = urllib.request.Request(url)
    req.add_header("apikey", SUPABASE_ANON_KEY)
    req.add_header("Authorization", f"Bearer {SUPABASE_SERVICE_ROLE_KEY}")

    with urllib.request.urlopen(req) as resp:
        payload = resp.read()
        content_type = resp.headers.get("Content-Type", "")
        if "json" in content_type:
            return json.loads(payload.decode("utf-8"))
        return payload


def list_tables() -> List[str]:
    """Return all table names exposed in the public schema."""

    openapi = supabase_request("/")
    paths = openapi.get("paths", {})
    return [path.lstrip("/") for path in paths if path.startswith("/") and path != "/"]


def fetch_table_data(table: str, limit: Optional[int] = None) -> List[Dict[str, Any]]:
    """Fetch rows from the given table."""

    query_params = {"select": "*"}
    if limit is not None:
        query_params["limit"] = str(limit)

    query_string = urllib.parse.urlencode(query_params)
    result = supabase_request(f"/{table}", f"?{query_string}")

    if isinstance(result, list):
        return result
    raise RuntimeError("Unexpected Supabase response format")


app = FastAPI(title="Supabase Data API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", summary="Health check")
def health_check() -> Dict[str, str]:
    return {"status": "ok"}


@app.get("/tables", summary="List available tables")
def get_tables() -> JSONResponse:
    try:
        tables = list_tables()
    except (urllib.error.HTTPError, RuntimeError) as error:
        raise HTTPException(status_code=500, detail=str(error)) from error

    return JSONResponse({"tables": tables})


@app.get("/tables/{table_name}", summary="Fetch table data")
def get_table_data(
    table_name: str,
    limit: Optional[int] = Query(
        default=100,
        ge=1,
        le=1000,
        description="Maximum number of rows to return (1-1000)."
    ),
) -> JSONResponse:
    try:
        rows = fetch_table_data(table_name, limit)
    except urllib.error.HTTPError as error:
        if error.code == 404:
            raise HTTPException(status_code=404, detail="Table not found") from error
        raise HTTPException(status_code=error.code, detail=error.reason) from error
    except RuntimeError as error:
        raise HTTPException(status_code=500, detail=str(error)) from error

    return JSONResponse({"table": table_name, "count": len(rows), "rows": rows})

