import type { AgentSignal, EconomyState, EnvironmentState, SimulationState } from "./types";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number, digits = 1): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function updateEnvironment(
  state: SimulationState,
  nextEconomy: EconomyState,
  agentSignal: AgentSignal
): EnvironmentState {
  const { environment, policies } = state;
  const green = policies.greenInvestment / 100;
  const extraction = policies.resourceExtraction / 100;
  const expansion = policies.urbanExpansion / 100;

  const renewableShare = clamp(
    environment.renewableShare +
      green * 0.78 +
      agentSignal.ecologicalStewardship * 0.42 +
      nextEconomy.innovation * 0.006 -
      extraction * 0.18,
    5,
    100
  );

  const emissions = clamp(
    environment.emissions +
      extraction * 0.7 +
      nextEconomy.productivity * 0.012 +
      expansion * 0.26 -
      green * 0.88 -
      renewableShare * 0.011 -
      agentSignal.ecologicalStewardship * 0.48,
    4,
    100
  );

  const pollution = clamp(
    environment.pollution +
      emissions * 0.025 +
      expansion * 0.24 -
      green * 0.58 -
      agentSignal.ecologicalStewardship * 0.52,
    3,
    100
  );

  const landUse = clamp(
    environment.landUse +
      expansion * 0.38 +
      extraction * 0.22 -
      green * 0.19 -
      agentSignal.infrastructureQuality * 0.11,
    8,
    100
  );

  const temperature = clamp(
    environment.temperature + emissions * 0.00095 - green * 0.012,
    0.2,
    5.8
  );

  const biodiversity = clamp(
    environment.biodiversity +
      green * 0.64 +
      agentSignal.ecologicalStewardship * 0.74 -
      pollution * 0.029 -
      landUse * 0.017 -
      Math.max(0, temperature - 1) * 0.3,
    1,
    100
  );

  const waterSecurity = clamp(
    environment.waterSecurity +
      green * 0.34 +
      biodiversity * 0.015 -
      pollution * 0.02 -
      Math.max(0, temperature - 1) * 0.28,
    5,
    100
  );

  const energyBalance = clamp(
    environment.energyBalance +
      renewableShare * 0.018 +
      nextEconomy.resourceSupply * 0.014 -
      state.population.total / 1_000_000 * 0.2,
    10,
    100
  );

  return {
    emissions: round(emissions),
    pollution: round(pollution),
    temperature: round(temperature, 2),
    biodiversity: round(biodiversity),
    energyBalance: round(energyBalance),
    renewableShare: round(renewableShare),
    waterSecurity: round(waterSecurity),
    landUse: round(landUse)
  };
}
