# apps/api/models.py
from __future__ import annotations
from typing import List
from pydantic import BaseModel

class City(BaseModel):
    name: str
    gdp: int
    population: int
    quality_of_life: float

class Country(BaseModel):
    name: str
    gdp: int
    population: int
    quality_of_life: float
    cities: List[City] = []

class Continent(BaseModel):
    continent: str
    countries: List[Country] = []

class TimeSeriesPoint(BaseModel):
    timestamp: int  # year
    # a generic single metric value;
    value: float

class MetricsResponse(BaseModel):
    city: str
    from_year: int
    to_year: int
    data: List[TimeSeriesPoint] = []
