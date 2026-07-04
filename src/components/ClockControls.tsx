import {
  CalendarDays,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  TimerReset
} from "lucide-react";
import { formatSimDate, scaleLabel } from "../simulation/clock";
import type { Scenario, ScenarioId, SimDate, TimeScale } from "../simulation/types";

interface ClockControlsProps {
  currentDate: SimDate;
  speed: TimeScale;
  isRunning: boolean;
  selectedScenario: Scenario;
  scenarios: Scenario[];
  onToggleRunning: () => void;
  onReset: () => void;
  onStepOnce: () => void;
  onSpeedChange: (speed: TimeScale) => void;
  onScenarioChange: (scenario: ScenarioId) => void;
}

const speeds: TimeScale[] = [1, 10, 100, 1000];

export function ClockControls({
  currentDate,
  speed,
  isRunning,
  selectedScenario,
  scenarios,
  onToggleRunning,
  onReset,
  onStepOnce,
  onSpeedChange,
  onScenarioChange
}: ClockControlsProps) {
  return (
    <section className="control-bar" aria-label="Accelerated clock engine controls">
      <div className="control-group clock-readout">
        <CalendarDays size={18} />
        <div>
          <span>Simulated date</span>
          <strong>{formatSimDate(currentDate)}</strong>
        </div>
      </div>

      <div className="control-group">
        <Gauge size={18} />
        <div>
          <span>Accelerated clock</span>
          <strong>{scaleLabel(speed)} virtual time</strong>
        </div>
      </div>

      <div className="speed-controls" aria-label="Time scaling options">
        {speeds.map((item) => (
          <button
            key={item}
            className={item === speed ? "speed-button active" : "speed-button"}
            type="button"
            onClick={() => onSpeedChange(item)}
            aria-pressed={item === speed}
          >
            x{item}
          </button>
        ))}
      </div>

      <div className="run-controls">
        <button className="primary-action" type="button" onClick={onToggleRunning}>
          {isRunning ? <Pause size={16} /> : <Play size={16} />}
          {isRunning ? "Pause" : "Run"}
        </button>
        <button className="icon-action" type="button" onClick={onStepOnce} aria-label="Advance one month">
          <SkipForward size={16} />
        </button>
        <button className="icon-action" type="button" onClick={onReset} aria-label="Reset simulation">
          <RotateCcw size={16} />
        </button>
      </div>

      <label className="scenario-select">
        <TimerReset size={16} />
        <span>Scenario</span>
        <select
          value={selectedScenario.id}
          onChange={(event) => onScenarioChange(event.target.value as ScenarioId)}
        >
          {scenarios.map((scenario) => (
            <option key={scenario.id} value={scenario.id}>
              {scenario.name}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}
