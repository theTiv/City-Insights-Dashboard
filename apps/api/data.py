import random
from typing import Dict, List
from .models import Continent, Country, City, MetricsResponse, TimeSeriesPoint


RANDOM_SEED = 42
rand = random.Random(RANDOM_SEED)


CONTINENTS = ["Europe", "Asia", "Americas", "Africa", "Oceania"]


COUNTRY_POOL = {
"Europe": ["France", "Germany", "UK", "Spain", "Italy", "Poland"],
"Asia": ["Japan", "China", "India", "South Korea", "Thailand"],
"Americas": ["USA", "Canada", "Brazil", "Mexico", "Argentina"],
"Africa": ["Nigeria", "Egypt", "Kenya", "South Africa", "Morocco"],
"Oceania": ["Australia", "New Zealand", "Fiji"]
}


CITY_POOL = {
"France": ["Paris", "Lyon", "Marseille"],
"Germany": ["Berlin", "Munich", "Hamburg"],
"UK": ["London", "Manchester", "Birmingham"],
"Spain": ["Madrid", "Barcelona", "Valencia"],
"Italy": ["Rome", "Milan", "Naples"],
"Poland": ["Warsaw", "Krakow", "Gdansk"],
"Japan": ["Tokyo", "Osaka", "Kyoto"],
"China": ["Beijing", "Shanghai", "Shenzhen"],
"India": ["Mumbai", "Delhi", "Bangalore"],
"South Korea": ["Seoul", "Busan", "Incheon"],
"Thailand": ["Bangkok", "Chiang Mai", "Phuket"],
"USA": ["New York", "Los Angeles", "Chicago"],
"Canada": ["Toronto", "Vancouver", "Montreal"],
"Brazil": ["Sao Paulo", "Rio de Janeiro", "Brasilia"],
"Mexico": ["Mexico City", "Guadalajara", "Monterrey"],
"Argentina": ["Buenos Aires", "Cordoba", "Rosario"],
"Nigeria": ["Lagos", "Abuja", "Kano"],
"Egypt": ["Cairo", "Alexandria", "Giza"],
"Kenya": ["Nairobi", "Mombasa", "Kisumu"],
"South Africa": ["Johannesburg", "Cape Town", "Durban"],
"Morocco": ["Casablanca", "Rabat", "Marrakesh"],
"Australia": ["Sydney", "Melbourne", "Brisbane"],
"New Zealand": ["Auckland", "Wellington", "Christchurch"],
"Fiji": ["Suva", "Nadi"]
}


# Helper generators


def make_city(name: str) -> City:
    base_pop = rand.randint(200_000, 15_000_000)
    gdp = int(base_pop * rand.uniform(10_000, 60_000) / 100) # very rough
    qol = round(rand.uniform(5.0, 9.5), 1)
    return City(name=name, gdp=gdp, population=base_pop, quality_of_life=qol)




def make_country(name: str) -> Country:
    cities = [make_city(c) for c in CITY_POOL.get(name, [f"City {i}" for i in range(1, 4)])]
    gdp = sum(c.gdp for c in cities)
    population = sum(c.population for c in cities)
    qol = round(sum(c.quality_of_life for c in cities) / len(cities), 1)
    return Country(name=name, gdp=gdp, population=population, quality_of_life=qol, cities=cities)




def get_continent(continent_name: str) -> Continent:
    countries = [make_country(c) for c in COUNTRY_POOL[continent_name]]
    return Continent(continent=continent_name, countries=countries)




def get_all_continents() -> List[Continent]:
    return [get_continent(c) for c in CONTINENTS]




def get_countries(continent: str) -> List[Country]:
    return get_continent(continent).countries




def get_cities(country: str) -> List[City]:
    return make_country(country).cities


def get_metrics(city: str, start_year: int, end_year: int, metric: str = "gdp") -> MetricsResponse:
    years = list(range(start_year, end_year + 1))

    # pick a realistic baseline + scale per metric so curves look different
    if metric == "population":
        base = rand.randint(500_000, 10_000_000)      # people
        step = (base * 0.012)                         # ~1.2% growth
        unit_scale = 1
    elif metric == "qol":
        base = rand.uniform(5.5, 8.5)                 # 0–10 index
        step = rand.uniform(-0.05, 0.07)
        unit_scale = 1
    else:  # gdp
        people = rand.randint(2_000_000, 30_000_000)
        base = int(people * rand.uniform(15_000, 60_000) / 100)  # rough GDP proxy
        step = (base * 0.03)                          # ~3% growth
        unit_scale = 1

    data = []
    value = base
    for y in years:
        # random walk with gentle drift
        if metric == "qol":
            value = max(4.5, min(9.8, value + step + rand.uniform(-0.08, 0.08)))
        else:
            value = value * rand.uniform(0.99, 1.05) + step
        data.append(TimeSeriesPoint(timestamp=y, value=round(value / unit_scale, 2)))

    return MetricsResponse(city=city, from_year=start_year, to_year=end_year, data=data)

