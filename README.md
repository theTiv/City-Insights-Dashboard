# City Insights Dashboard

React + TypeScript + FastAPI dashboard that visualises fictional city data.

## Tech
- **Frontend**: React (Vite), TypeScript, Tailwind, Recharts, TanStack Query, Zustand
- **Backend**: FastAPI, Pydantic, Uvicorn

## Features
- Drill-down bar chart: Continent → Country → City
- Trend area/line chart per city (GDP / Population / QoL)
- Bubble comparison: GDP (x) vs QoL (y), bubble size = Population
- Dark mode toggle (persists)
- Deterministic mock data for consistent demos

## Run locally
```bash
# backend
cd apps/api
uvicorn apps.api.main:app --reload --port 8000

# frontend (in another terminal)
cd apps/web
pnpm install
pnpm dev
