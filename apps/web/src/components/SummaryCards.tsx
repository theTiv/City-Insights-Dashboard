import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { useFilters } from "../store/filters";

export default function SummaryCards() {
  const { continent } = useFilters();
  const continentsQ = useQuery({
    queryKey: ["continents"],
    queryFn: async () => (await api.get<string[]>("/continents")).data,
  });
  const countriesQ = useQuery({
    queryKey: ["countries", continent],
    queryFn: async () =>
      (await api.get("/countries", { params: { continent } })).data,
    enabled: !!continent,
  });

  const totalContinents = continentsQ.data?.length ?? 0;
  const totalCountries = countriesQ.data?.length ?? 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card label="Continents" value={totalContinents} />
      <Card label="Countries" value={totalCountries} />
      <Card label="Demo KPI" value={Math.max(1, totalCountries * 3)} />
      <Card label="Another KPI" value={42} />
    </div>
  );
}

function Card({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl p-4 border bg-[color:var(--panel)] border-[color:var(--muted)]">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}
