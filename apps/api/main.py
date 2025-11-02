from typing import List
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from .models import City, Continent, Country, MetricsResponse
from .data import get_all_continents, get_countries, get_cities, get_metrics, CONTINENTS


app = FastAPI(title="City Insights API")


app.add_middleware(
CORSMiddleware,
allow_origins=["*"],
allow_credentials=True,
allow_methods=["*"],
allow_headers=["*"],
)


@app.get("/continents", response_model=List[Continent])
async def continents():
    return get_all_continents()

@app.get("/countries", response_model=List[Country])
async def countries(continent: str = Query(...)):
    return get_countries(continent)


@app.get("/cities", response_model=List[City])
async def cities(country: str = Query(...)):
    return get_cities(country)


@app.get("/metrics", response_model=MetricsResponse)
async def metrics(city: str, metric: str = "gdp", from_year: int = 2000, to_year: int = 2025):
    return get_metrics(city, from_year, to_year, metric)
