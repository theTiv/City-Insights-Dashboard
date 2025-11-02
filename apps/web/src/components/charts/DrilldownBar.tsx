import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useFilters } from "../../store/filters";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";

const nf = new Intl.NumberFormat("en", { notation: "compact" });

function formatMetric(metric: string, n: number) {
  if (metric === "qol") return n.toFixed(1);
  return nf.format(n);
}

export default function DrilldownBar() {
  const { country, metric } = useFilters();

  const citiesQ = useQuery({
    queryKey: ["cities", country],
    queryFn: async () =>
      (await api.get("/cities", { params: { country } })).data,
    enabled: !!country,
  });

  // Build categorical data: { name: "London", value: 123 }
  const data =
    (citiesQ.data ?? []).map((c: any) => ({
      name: c.name,
      value:
        metric === "gdp"
          ? c.gdp
          : metric === "population"
          ? c.population
          : c.quality_of_life,
    })) ?? [];

  return (
    <div className="rounded-xl p-4 border bg-[color:var(--panel)] border-[color:var(--muted)]">
      <div className="mb-2 font-medium">
        {metric === "gdp"
          ? "GDP"
          : metric === "population"
          ? "Population"
          : "Quality of Life"}{" "}
        by City
        {country ? ` — ${country}` : ""}
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ left: 8, right: 12, top: 6, bottom: 12 }}
          >
            <CartesianGrid stroke="var(--muted)" />
            {/* Use the city name as a CATEGORY axis */}
            <XAxis
              dataKey="name"
              type="category"
              tick={{ fontSize: 11, fill: "var(--text)" }}
              interval="preserveStartEnd"
              tickMargin={6}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "var(--text)" }}
              tickFormatter={(n) => formatMetric(metric, n as number)}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "var(--accent-soft)" }}
              labelStyle={{ color: "var(--text)" }}
              contentStyle={{
                background: "var(--panel)",
                border: "1px solid var(--muted)",
                color: "var(--text)",
                borderRadius: 8,
              }}
              formatter={(val: any) => [
                formatMetric(metric, Number(val)),
                metric,
              ]}
              labelFormatter={(label) => String(label)}
            />
            <Bar dataKey="value" fill="var(--accent)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
