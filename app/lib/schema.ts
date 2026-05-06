export type KPI = {
  label: string;
  value: string;
};

export type Chart = {
  type: "line" | "bar" | "pie";
  title: string;
  data: any;
};

export type Dashboard = {
  title: string;
  kpis: KPI[];
  charts: Chart[];
  insights: string[];
};