# Quick Start Guide

## Prerequisites

1. **Node.js 18+** installed
2. **Python 3.9+** installed
3. **Backend API** must be running

## Step 1: Start the Backend API

In a terminal, navigate to the backend directory and start the API:

```bash
cd /Users/ayushsingh/Desktop/Projects/datavisu/project1/backend
python3 -m uvicorn read_supabase:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at `http://localhost:8000`

## Step 2: Install Frontend Dependencies

In a new terminal, navigate to the frontend directory:

```bash
cd /Users/ayushsingh/Desktop/Projects/datavisu/project1/frontend
npm install
```

## Step 3: Start the Frontend

```bash
npm run dev
```

The dashboard will be available at `http://localhost:3000`

## Step 4: Access the Dashboard

Open your browser and navigate to:
- **Dashboard**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs

## Features

✅ Interactive charts and visualizations
✅ Multiple filter options (Year, Topic, Sector, Region, PEST, Source, Country)
✅ Real-time data filtering
✅ Responsive design
✅ Modern UI with Tailwind CSS

## Troubleshooting

### Backend API not responding
- Make sure the backend is running on port 8000
- Check that `.env.local` file exists in the backend directory with correct credentials

### Frontend can't connect to API
- Verify `NEXT_PUBLIC_API_URL=http://localhost:8000` in `.env.local`
- Check CORS settings in the backend

### Installation issues
- Make sure you're using Node.js 18 or higher
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

