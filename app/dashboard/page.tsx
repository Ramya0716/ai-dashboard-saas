"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("dashboard");

    console.log("RAW LOCALSTORAGE:", saved);

    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error("JSON parse error:", e);
      }
    }

    setLoading(false);
  }, []);

  if (loading) {
    return <div className="p-10">Loading dashboard...</div>;
  }

  if (!data) {
    return <div className="p-10">No dashboard generated yet</div>;
  }

  return (
    <div className="p-10 space-y-6">
      <h1 className="text-3xl font-bold">{data.title}</h1>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data?.kpis?.map((kpi: any, i: number) => (
          <div key={i} className="p-4 border rounded">
            <p className="text-gray-500 text-sm">{kpi.label}</p>
            <p className="text-xl font-bold">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Insights */}
      <div>
        <h2 className="font-semibold mb-2">Insights</h2>
        <ul className="list-disc pl-5">
          {data?.insights?.map((insight: string, i: number) => (
            <li key={i}>{insight}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}