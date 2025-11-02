import { useQuery } from "@tanstack/react-query";
import { endpoints } from "../lib/api";
import { useFilters } from "../store/filters";
import type { Continent, Country } from "../types";

export default function Sidebar() {
  const {
    continent,
    country,
    city,
    yearFrom,
    yearTo,
    metric,
    set,
    resetDrilldown,
  } = useFilters();

  const continentsQ = useQuery({
    queryKey: ["continents"],
    queryFn: () => endpoints.continents(), // Continent[]
  });

  const countriesQ = useQuery({
    queryKey: ["countries", continent],
    queryFn: () => endpoints.countries(continent!), // Country[]
    enabled: !!continent,
  });

  const citiesQ = useQuery({
    queryKey: ["cities", country],
    queryFn: () => endpoints.cities(country!),
    enabled: !!country,
  });

  return (
    <aside
      className="w-72 p-4 space-y-4 border-r border-[color:var(--muted)] 
+                  bg-[color:var(--panel)]"
    >
      <div>
        <label className="block text-sm mb-1">Continent</label>
        <select
          className="w-full border rounded p-2"
          value={continent ?? ""}
          onChange={(e) =>
            set({ continent: e.target.value || null, country: null })
          }
        >
          <option value="">All</option>
          {continentsQ.data?.map((c: Continent) => (
            <option key={c.continent} value={c.continent}>
              {c.continent}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm mb-1">Country</label>
        <select
          className="w-full border rounded p-2"
          value={country ?? ""}
          onChange={(e) => set({ country: e.target.value || null, city: null })}
          disabled={!continent}
        >
          <option value="">All</option>
          {countriesQ.data?.map((c: Country) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {country && (
        <div>
          <label className="block text-xs font-medium text-zinc-500 mb-1">
            City
          </label>
          <select
            className="w-full border rounded p-2"
            value={city ?? ""}
            onChange={(e) => set({ city: e.target.value || null })}
            disabled={!country}
          >
            <option value="">Select a city</option>
            {citiesQ.data?.map((ci: any) => (
              <option key={ci.name} value={ci.name}>
                {ci.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm mb-1">From</label>
          <input
            className="w-full border rounded p-2"
            type="number"
            value={yearFrom}
            onChange={(e) => set({ yearFrom: +e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm mb-1">To</label>
          <input
            className="w-full border rounded p-2"
            type="number"
            value={yearTo}
            onChange={(e) => set({ yearTo: +e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm mb-1">Metric</label>
        <select
          className="w-full border rounded p-2"
          value={metric}
          onChange={(e) => set({ metric: e.target.value as any })}
        >
          <option value="gdp">GDP</option>
          <option value="population">Population</option>
          <option value="qol">Quality of Life</option>
        </select>
      </div>

      <button className="text-sm underline" onClick={resetDrilldown}>
        Reset drill‑down
      </button>
    </aside>
  );
}
