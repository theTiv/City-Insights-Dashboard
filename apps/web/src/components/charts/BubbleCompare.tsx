import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  type TooltipProps,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";
import { useFilters } from "../../store/filters";

type VT = number; // ValueType
type NT = string; // NameType

export default function BubbleCompare() {
  const { continent } = useFilters();
  const fmt = new Intl.NumberFormat("en", { notation: "compact" });

  const countriesQ = useQuery({
    queryKey: ["countries", continent],
    queryFn: async () =>
      (await api.get("/countries", { params: { continent } })).data,
    enabled: !!continent,
  });

  const cities = (countriesQ.data ?? []).flatMap((co: any) =>
    co.cities.map((ci: any) => ({
      name: ci.name,
      gdp: ci.gdp,
      qol: ci.quality_of_life,
      population: ci.population,
    }))
  );

function BubbleTip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div
      className="rounded-md border p-2 text-sm shadow-sm"
      style={{
        background: "var(--panel)",
        color: "var(--text)",
        borderColor: "var(--muted)",
      }}
    >
      <div className="font-medium">{d.name}</div>
      <div>GDP: {fmt.format(d.gdp)}</div>
      <div>Population: {fmt.format(d.population)}</div>
      <div>Quality of Life: {d.qol.toFixed(1)}</div>
    </div>
  );
}

  return (
    <div className="rounded-xl p-4 border bg-[color:var(--panel)] border-[color:var(--muted)]">
      <div className="mb-2 font-medium">
        GDP vs Quality of Life {continent ? `— ${continent}` : ""}
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ left: 8, right: 12, top: 10, bottom: 22 }}>
            <CartesianGrid />
            <XAxis
              dataKey="gdp"
              tick={{ fontSize: 11 }}
              tickFormatter={(n: number) => fmt.format(n)}
              minTickGap={14}
              tickMargin={6}
              interval="preserveStartEnd"
              label={{
                value: "GDP",
                position: "insideBottomRight",
                offset: -2,
              }}
              type="number"
              domain={["dataMin", "dataMax"]}
            />
            <YAxis
              dataKey="qol"
              domain={[4, 10]}
              tick={{ fontSize: 11 }}
              tickMargin={6}
              label={{
                value: "Quality of Life",
                angle: -90,
                position: "insideLeft",
              }}
              type="number"
            />
            <ZAxis dataKey="population" range={[60, 600]} name="Population" />
            <RechartsTooltip content={<BubbleTip />} />
            <Scatter data={cities} fill="var(--accent)" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
