import type { CSSProperties } from "react";
import {
  Factory,
  FlaskConical,
  Home,
  Landmark,
  Leaf,
  Server,
  Trees,
  Wheat,
  Zap,
  type LucideIcon
} from "lucide-react";
import type { SimulationState, ZoneType } from "../simulation/types";

interface CivilizationMapProps {
  state: SimulationState;
}

const zoneIcons: Record<ZoneType, LucideIcon> = {
  housing: Home,
  energy: Zap,
  agriculture: Wheat,
  industry: Factory,
  research: FlaskConical,
  nature: Trees,
  governance: Landmark,
  data: Server
};

function zoneStyle(accent: string): CSSProperties {
  return {
    "--zone-accent": accent
  } as CSSProperties;
}

function zoneStatus(productivity: number, pollution: number, health: number): string {
  if (pollution > 62) {
    return "Stress";
  }

  if (health > 82 && productivity > 70) {
    return "Thriving";
  }

  if (productivity > 76) {
    return "High output";
  }

  return "Stable";
}

export function CivilizationMap({ state }: CivilizationMapProps) {
  return (
    <section className="panel map-panel" aria-label="Civilization sandbox map">
      <div className="panel-heading map-heading">
        <div>
          <span className="section-label">Metaverse region Nexus-7</span>
          <h2>Civilization Sandbox</h2>
        </div>
        <div className="map-summary" aria-label="Sandbox summary">
          <span>{state.environment.energyBalance.toFixed(0)}% energy</span>
          <span>{state.economy.innovation.toFixed(0)}% innovation</span>
          <span>{state.environment.renewableShare.toFixed(0)}% renewable</span>
        </div>
      </div>

      <div className="map-canvas">
        <div className="zone-grid">
          {state.mapZones.map((zone) => {
            const Icon = zoneIcons[zone.type];

            return (
              <article className="zone-card" key={zone.id} style={zoneStyle(zone.accent)}>
                <div className="zone-topline">
                  <div className="zone-icon">
                    <Icon size={18} />
                  </div>
                  <span>{zoneStatus(zone.productivity, zone.pollution, zone.health)}</span>
                </div>
                <h3>{zone.name}</h3>
                <div className="zone-metrics">
                  <div>
                    <span>Pop</span>
                    <strong>{zone.population.toFixed(0)}</strong>
                  </div>
                  <div>
                    <span>Prod</span>
                    <strong>{zone.productivity.toFixed(0)}</strong>
                  </div>
                  <div>
                    <span>Eco</span>
                    <strong>{Math.max(0, 100 - zone.pollution).toFixed(0)}</strong>
                  </div>
                </div>
                <div className="zone-bar" aria-hidden="true">
                  <span style={{ width: `${Math.min(100, zone.health)}%` }} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
