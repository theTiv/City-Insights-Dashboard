
export type City = {
  name: string;
  gdp: number;
  population: number;
  quality_of_life: number;
};
export type Country = {
  name: string;
  gdp: number;
  population: number;
  quality_of_life: number;
  cities: City[];
};

export type Continent = {
  continent: string;
  countries: Country[];
};

export type MetricsPoint = {
  year: number;
  gdp: number;
  population: number;
  qol: number;
};
export type MetricsResponse = {
  city: string;
  from_year: number;
  to_year: number;
  data: MetricsPoint[];
};
