import axios from "axios";
import type { Continent, Country, City, MetricsResponse } from "../types";

export const api = axios.create({ baseURL: "http://localhost:8000" });

// small helper so we don’t repeat .data everywhere
async function get<T>(path: string, params?: Record<string, string | number>) {
  const res = await api.get<T>(path, { params });
  return res.data;
}

export const endpoints = {
  continents: () => get<Continent[]>("/continents"),
  countries: (continent: string) => get<Country[]>("/countries", { continent }),
  cities: (country: string) => get<City[]>("/cities", { country }),
  metrics: (city: string, from_year = 2000, to_year = 2025) =>
    get<MetricsResponse>("/metrics", { city, from_year, to_year }),
};
