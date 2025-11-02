import { useQuery } from "@tanstack/react-query";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { api } from "../../lib/api";
import { useFilters } from "../../store/filters";
import { useMemo } from "react";

const nf = new Intl.NumberFormat("en", { notation: "compact" });

export default function TrendLine() {
  const { city, yearFrom, yearTo, metric } = useFilters();
  const fmt = new Intl.NumberFormat("en", { notation: "compact" });
  const q = useQuery({
    queryKey: ["metrics", city, yearFrom, yearTo],
    queryFn: async () =>
      (
        await api.get("/metrics", {
          params: { city, from_year: yearFrom, to_year: yearTo },
        })
      ).data,
    enabled: !!city,
  });

  // Normalize both possible payload shapes
  const data = useMemo(() => {
    const pts = q.data?.data ?? [];
    return pts.map((p: any) => ({
      year: p.year ?? p.timestamp,
      gdp: p.gdp ?? (metric === "gdp" ? p.value : undefined),
      population:
        p.population ?? (metric === "population" ? p.value : undefined),
      qol: p.qol ?? (metric === "qol" ? p.value : undefined),
    }));
  }, [q.data, metric]);

  const yKey = metric === "qol" ? "qol" : metric; // gdp | population | qol
  const yLabel = metric === "qol" ? "Quality of Life" : metric.toUpperCase();

  return (
    <div className="rounded-xl p-4 border bg-[color:var(--panel)] border-[color:var(--muted)]">
      <div className="mb-2 font-medium">
        {city
          ? `${yLabel} ${yearFrom}–${yearTo} — ${city}`
          : "Select a city for trend"}
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#000" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#000" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <YAxis tickFormatter={(n: number) => fmt.format(n)} />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(v: number) => [`${metric} : ${fmt.format(v)}`, ""]}
              contentStyle={{
                background: "var(--panel)",
                color: "var(--text)",
                border: "1px solid var(--muted)",
                boxShadow: "0 6px 18px var(--accent-soft)",
              }}
              labelStyle={{ color: "var(--text)" }}
            />

            <Area
              type="monotone"
              dataKey={yKey}
              stroke="var(--accent)"
              fill="var(--accent-soft)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
