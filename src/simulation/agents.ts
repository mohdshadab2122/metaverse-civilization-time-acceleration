import type { Agent, AgentSignal, SimulationAction, SimulationState } from "./types";

const emptySignal: AgentSignal = {
  infrastructureQuality: 0,
  productivityBoost: 0,
  innovationBoost: 0,
  tradeLiquidity: 0,
  ecologicalStewardship: 0,
  governanceTrust: 0
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function assessOutcome(state: SimulationState): number {
  const { population, economy, environment } = state;

  return round(
    population.happiness * 0.2 +
      population.stability * 0.18 +
      population.health * 0.12 +
      economy.employment * 0.12 +
      economy.resourceSupply * 0.1 +
      (100 - economy.inequality) * 0.1 +
      environment.biodiversity * 0.09 +
      (100 - environment.pollution) * 0.06 +
      environment.waterSecurity * 0.03,
    2
  );
}

function actionPriority(action: SimulationAction, state: SimulationState): number {
  const urgency: Record<string, number> = {
    stability: 100 - state.population.stability,
    productivity: 100 - state.economy.productivity,
    landUse: state.environment.landUse,
    employment: 100 - state.economy.employment,
    inequality: state.economy.inequality,
    energyBalance: 100 - state.environment.energyBalance,
    education: 100 - state.population.education,
    credits: 100 - Math.min(100, state.economy.credits / 2.2),
    resourceSupply: 100 - state.economy.resourceSupply,
    happiness: 100 - state.population.happiness,
    biodiversity: 100 - state.environment.biodiversity,
    emissions: state.environment.emissions,
    waterSecurity: 100 - state.environment.waterSecurity,
    health: 100 - state.population.health
  };

  return action.learnedScore + action.expectedImpact * 0.45 + (urgency[action.targetVariable] ?? 30) / 250;
}

function chooseAction(agent: Agent, state: SimulationState): SimulationAction {
  return [...agent.actions].sort((a, b) => actionPriority(b, state) - actionPriority(a, state))[0];
}

function applyActionSignal(signal: AgentSignal, action: SimulationAction, influence: number): AgentSignal {
  const nextSignal = { ...signal };
  const amount = action.expectedImpact * influence;

  switch (action.name) {
    case "Allocate smart housing":
    case "Optimize transit grids":
    case "Limit sprawl":
      nextSignal.infrastructureQuality += amount;
      nextSignal.governanceTrust += amount * 0.22;
      break;
    case "Coordinate work guilds":
    case "Automate routine labor":
      nextSignal.productivityBoost += amount;
      break;
    case "Balance wages":
      nextSignal.governanceTrust += amount;
      break;
    case "Train climate models":
    case "Prototype fusion farms":
    case "Accelerate education mesh":
      nextSignal.innovationBoost += amount;
      break;
    case "Stabilize credit markets":
    case "Route scarce materials":
    case "Fund civic cooperatives":
      nextSignal.tradeLiquidity += amount;
      nextSignal.governanceTrust += amount * 0.14;
      break;
    case "Expand green corridors":
    case "Audit emissions":
    case "Restore water cycles":
      nextSignal.ecologicalStewardship += amount;
      break;
    case "Negotiate civic charter":
    case "Open policy referendums":
    case "Deploy emergency reserves":
      nextSignal.governanceTrust += amount;
      break;
    default:
      nextSignal.productivityBoost += amount * 0.25;
      break;
  }

  return nextSignal;
}

export function getAgentSignal(state: SimulationState): AgentSignal {
  return state.agents.reduce((signal, agent) => {
    const selectedAction = chooseAction(agent, state);
    return applyActionSignal(signal, selectedAction, agent.influence);
  }, emptySignal);
}

function actionReward(action: SimulationAction, state: SimulationState, delta: number): number {
  const targetRewards: Record<string, number> = {
    stability: (state.population.stability - 70) / 100,
    productivity: (state.economy.productivity - 65) / 100,
    landUse: (58 - state.environment.landUse) / 100,
    employment: (state.economy.employment - 78) / 100,
    inequality: (38 - state.economy.inequality) / 100,
    energyBalance: (state.environment.energyBalance - 72) / 100,
    education: (state.population.education - 62) / 100,
    credits: (state.economy.credits - 120) / 180,
    resourceSupply: (state.economy.resourceSupply - 68) / 100,
    happiness: (state.population.happiness - 66) / 100,
    biodiversity: (state.environment.biodiversity - 66) / 100,
    emissions: (48 - state.environment.emissions) / 100,
    waterSecurity: (state.environment.waterSecurity - 70) / 100,
    health: (state.population.health - 72) / 100
  };

  return delta / 50 + (targetRewards[action.targetVariable] ?? 0) * action.expectedImpact;
}

export function trainAgents(state: SimulationState): Agent[] {
  const outcome = assessOutcome(state);
  const delta = outcome - state.lastOutcomeScore;

  return state.agents.map((agent) => {
    const selectedAction = chooseAction(agent, state);
    const nextActions = agent.actions.map((action) => {
      const reward = actionReward(action, state, delta);
      const selectedBonus = action.name === selectedAction.name ? 0.024 : 0;

      return {
        ...action,
        learnedScore: round(clamp(action.learnedScore + reward * 0.08 + selectedBonus, -1, 1), 3)
      };
    });

    const confidence = clamp(
      agent.confidence + delta * 0.18 + selectedAction.expectedImpact * 0.3,
      35,
      96
    );

    return {
      ...agent,
      actions: nextActions,
      confidence: round(confidence, 1),
      lastDecision: selectedAction.name
    };
  });
}
