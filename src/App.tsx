import { useEffect, useMemo, useState } from "react";
import { AppShell } from "./components/AppShell";
import { AgentPanel } from "./components/AgentPanel";
import { ChartsPanel } from "./components/ChartsPanel";
import { CivilizationMap } from "./components/CivilizationMap";
import { ClockControls } from "./components/ClockControls";
import { EventLog } from "./components/EventLog";
import { MetricsPanel } from "./components/MetricsPanel";
import { PolicyControls } from "./components/PolicyControls";
import { formatSimDate, getTickInterval } from "./simulation/clock";
import { getScenarioPolicies, cloneInitialState, scenarios } from "./simulation/initialState";
import { SimulationEngine } from "./simulation/engine";
import type { PolicySettings, ScenarioId, SimulationState, TimeScale } from "./simulation/types";

function App() {
  const [state, setState] = useState<SimulationState>(() => cloneInitialState());

  useEffect(() => {
    if (!state.isRunning) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setState((current) => SimulationEngine.step(current));
    }, getTickInterval(state.speed));

    return () => window.clearInterval(timer);
  }, [state.isRunning, state.speed]);

  const selectedScenario = useMemo(
    () => scenarios.find((scenario) => scenario.id === state.selectedScenario) ?? scenarios[0],
    [state.selectedScenario]
  );

  function handleToggleRunning() {
    setState((current) => ({
      ...current,
      isRunning: !current.isRunning
    }));
  }

  function handleReset() {
    setState(cloneInitialState());
  }

  function handleSpeedChange(speed: TimeScale) {
    setState((current) => ({
      ...current,
      speed
    }));
  }

  function handleScenarioChange(scenarioId: ScenarioId) {
    const nextPolicies = getScenarioPolicies(scenarioId);
    const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];

    setState((current) => ({
      ...current,
      selectedScenario: scenarioId,
      policies: { ...nextPolicies },
      eventLog: [
        {
          id: `scenario-${scenarioId}-${current.currentDate.monthIndex}`,
          dateLabel: formatSimDate(current.currentDate),
          title: `${scenario.name} loaded`,
          description: scenario.description,
          severity: "info" as const
        },
        ...current.eventLog
      ].slice(0, 12)
    }));
  }

  function handlePolicyChange(key: keyof PolicySettings, value: number) {
    setState((current) => ({
      ...current,
      policies: {
        ...current.policies,
        [key]: value
      }
    }));
  }

  function handleStepOnce() {
    setState((current) => SimulationEngine.step(current));
  }

  return (
    <AppShell>
      <ClockControls
        currentDate={state.currentDate}
        speed={state.speed}
        isRunning={state.isRunning}
        selectedScenario={selectedScenario}
        scenarios={scenarios}
        onToggleRunning={handleToggleRunning}
        onReset={handleReset}
        onStepOnce={handleStepOnce}
        onSpeedChange={handleSpeedChange}
        onScenarioChange={handleScenarioChange}
      />

      <main className="dashboard-grid" aria-label="ChronoCivilization simulator dashboard">
        <section className="primary-column" aria-label="Civilization sandbox and charts">
          <CivilizationMap state={state} />
          <ChartsPanel history={state.chartHistory} />
        </section>

        <aside className="side-column" aria-label="Model controls and observations">
          <MetricsPanel state={state} />
          <PolicyControls policies={state.policies} onPolicyChange={handlePolicyChange} />
          <AgentPanel agents={state.agents} outcomeScore={state.lastOutcomeScore} />
          <EventLog events={state.eventLog} />
        </aside>
      </main>
    </AppShell>
  );
}

export default App;
