import React from "react";
import LineChart from "@/components/ui/charts/LineChart";
import BarChart from "@/components/ui/charts/BarChart";
import PieChart from "@/components/ui/charts/PieChart";

type Series = { x: string; y: number }[];
type Bucket = { label: string; value: number }[];

export default function DashboardCharts({
  salesSeries = [],
  orderCounts = [],
  revenueByCategory = [],
}: {
  salesSeries?: Series;
  orderCounts?: Bucket;
  revenueByCategory?: Bucket;
}) {
  return (
    <div className="dashboard-charts space-y-6">
      <LineChart data={salesSeries} ariaLabel="Sales over time" />
      <BarChart data={orderCounts} ariaLabel="Orders by status" />
      <PieChart data={revenueByCategory} ariaLabel="Revenue by category" />

      <section
        role="region"
        aria-label="Chart data summary"
        style={{
          position: "absolute",
          left: -9999,
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        <h4>Chart Data Summary</h4>
        <p>Summarized chart data for screen readers.</p>
      </section>
    </div>
  );
}
