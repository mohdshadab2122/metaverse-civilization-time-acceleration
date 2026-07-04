import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { ChartPoint } from "../simulation/types";

interface ChartsPanelProps {
  history: ChartPoint[];
}

export function ChartsPanel({ history }: ChartsPanelProps) {
  return (
    <section className="panel charts-panel" aria-label="Visualization dashboard">
      <div className="panel-heading">
        <div>
          <span className="section-label">Visualization Dashboard</span>
          <h2>Long-Term Evolution</h2>
        </div>
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Society and Economy</h3>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={history} margin={{ top: 12, right: 18, bottom: 6, left: 0 }}>
              <CartesianGrid stroke="#e5e7eb" strokeDasharray="4 4" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} minTickGap={28} />
              <YAxis tick={{ fontSize: 11 }} width={34} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="population" name="Population (M)" stroke="#14b8a6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="gdp" name="GDP (T)" stroke="#f59e0b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="stability" name="Stability" stroke="#0ea5e9" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="happiness" name="Happiness" stroke="#f97316" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Environment and Resources</h3>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={history} margin={{ top: 12, right: 18, bottom: 6, left: 0 }}>
              <CartesianGrid stroke="#e5e7eb" strokeDasharray="4 4" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} minTickGap={28} />
              <YAxis tick={{ fontSize: 11 }} width={34} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="biodiversity" name="Biodiversity" stroke="#16a34a" fill="#dcfce7" strokeWidth={2} />
              <Area type="monotone" dataKey="resources" name="Resources" stroke="#6366f1" fill="#e0e7ff" strokeWidth={2} />
              <Line type="monotone" dataKey="pollution" name="Pollution" stroke="#ef4444" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="temperature" name="Temp C" stroke="#f97316" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
