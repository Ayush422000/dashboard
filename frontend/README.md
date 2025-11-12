# Data Visualization Dashboard

A modern, interactive data visualization dashboard built with Next.js, React, and Recharts.

## Features

- 📊 Interactive charts and visualizations
- 🔍 Advanced filtering system
- 📱 Responsive design
- 🎨 Modern UI with Tailwind CSS
- ⚡ Fast data loading from Supabase API

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend API running on `http://localhost:8000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file in the frontend directory:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Filters

- End Year
- Topic
- Sector
- Region
- PEST (PESTLE)
- Source
- Country
- City (placeholder)

## Charts

- Average Intensity by Sector
- Likelihood Distribution
- Average Relevance by Country
- Year Distribution
- Topic Distribution
- Region Distribution

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Chart library
- **Axios** - HTTP client

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main dashboard page
│   └── globals.css     # Global styles
├── components/
│   ├── Charts.tsx      # Chart components
│   └── Filters.tsx     # Filter components
├── lib/
│   ├── api.ts          # API service
│   └── types.ts        # TypeScript types
└── package.json
```

