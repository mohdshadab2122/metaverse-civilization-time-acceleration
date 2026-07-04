import { Activity, Coins, Leaf, ShieldCheck, Smile, Thermometer, TrendingUp, Users } from "lucide-react";
import type { SimulationState } from "../simulation/types";

interface MetricsPanelProps {
  state: SimulationState;
}

function compactNumber(value: number): string {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 2
  }).format(value);
}

export function MetricsPanel({ state }: MetricsPanelProps) {
  const metrics = [
    {
      label: "Population",
      value: compactNumber(state.population.total),
      detail: `${state.population.growthRate}% annualized growth`,
      icon: Users,
      tone: "teal"
    },
    {
      label: "GDP / Credits",
      value: `${(state.economy.gdp / 1000).toFixed(2)}T`,
      detail: `${state.economy.credits.toFixed(1)} civic credits`,
      icon: Coins,
      tone: "amber"
    },
    {
      label: "Happiness",
      value: `${state.population.happiness.toFixed(0)}%`,
      detail: `${state.population.health.toFixed(0)}% public health`,
      icon: Smile,
      tone: "coral"
    },
    {
      label: "Stability",
      value: `${state.population.stability.toFixed(0)}%`,
      detail: `${state.economy.employment.toFixed(0)}% employment`,
      icon: ShieldCheck,
      tone: "blue"
    },
    {
      label: "Economy",
      value: `${state.economy.productivity.toFixed(0)}%`,
      detail: `${state.economy.resourceSupply.toFixed(0)}% resources`,
      icon: TrendingUp,
      tone: "green"
    },
    {
      label: "Environment",
      value: `${state.environment.biodiversity.toFixed(0)}%`,
      detail: `${state.environment.pollution.toFixed(0)}% pollution`,
      icon: Leaf,
      tone: "emerald"
    },
    {
      label: "Temperature",
      value: `+${state.environment.temperature.toFixed(2)}C`,
      detail: `${state.environment.emissions.toFixed(0)} emissions index`,
      icon: Thermometer,
      tone: "orange"
    },
    {
      label: "Outcome Score",
      value: `${state.lastOutcomeScore.toFixed(1)}`,
      detail: "weighted AI training reward",
      icon: Activity,
      tone: "violet"
    }
  ];

  return (
    <section className="panel metrics-panel" aria-label="Civilization metrics">
      <div className="panel-heading">
        <div>
          <span className="section-label">Live indices</span>
          <h2>Societal State</h2>
        </div>
      </div>

      <div className="metric-grid">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article className={`metric-card ${metric.tone}`} key={metric.label}>
              <div className="metric-icon">
                <Icon size={17} />
              </div>
              <div>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <small>{metric.detail}</small>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
