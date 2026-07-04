import { SlidersHorizontal } from "lucide-react";
import type { PolicySettings } from "../simulation/types";

interface PolicyControlsProps {
  policies: PolicySettings;
  onPolicyChange: (key: keyof PolicySettings, value: number) => void;
}

const policyMeta: Array<{
  key: keyof PolicySettings;
  label: string;
  description: string;
}> = [
  {
    key: "taxation",
    label: "Taxation",
    description: "Funds public services but may slow private credits"
  },
  {
    key: "greenInvestment",
    label: "Green Investment",
    description: "Improves biodiversity, renewables, and water security"
  },
  {
    key: "researchFunding",
    label: "Research Funding",
    description: "Raises innovation and agent-assisted discovery"
  },
  {
    key: "urbanExpansion",
    label: "Urban Expansion",
    description: "Increases housing and labor access with land pressure"
  },
  {
    key: "resourceExtraction",
    label: "Resource Extraction",
    description: "Boosts supply while increasing emissions risk"
  }
];

export function PolicyControls({ policies, onPolicyChange }: PolicyControlsProps) {
  return (
    <section className="panel policy-panel" aria-label="Policy controls">
      <div className="panel-heading">
        <div>
          <span className="section-label">Policy Controls</span>
          <h2>Experiment Inputs</h2>
        </div>
        <SlidersHorizontal size={18} />
      </div>

      <div className="policy-list">
        {policyMeta.map((item) => (
          <label className="policy-row" key={item.key}>
            <div className="policy-copy">
              <span>{item.label}</span>
              <small>{item.description}</small>
            </div>
            <div className="policy-control">
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={policies[item.key]}
                onChange={(event) => onPolicyChange(item.key, Number(event.target.value))}
              />
              <strong>{policies[item.key]}</strong>
            </div>
          </label>
        ))}
      </div>
    </section>
  );
}
