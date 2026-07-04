import type { AgentSignal, EconomyState, SimulationState } from "./types";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number, digits = 1): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function updateEconomy(
  state: SimulationState,
  agentSignal: AgentSignal
): EconomyState {
  const { economy, environment, policies, population } = state;
  const research = policies.researchFunding / 100;
  const expansion = policies.urbanExpansion / 100;
  const extraction = policies.resourceExtraction / 100;
  const taxation = policies.taxation / 100;
  const populationPressure = population.total / 1_000_000;
  const resourceStress = 100 - economy.resourceSupply;

  const productivity = clamp(
    economy.productivity +
      research * 0.72 +
      expansion * 0.28 +
      agentSignal.productivityBoost * 0.82 +
      agentSignal.infrastructureQuality * 0.28 -
      environment.pollution * 0.018 -
      economy.inequality * 0.012,
    20,
    100
  );

  const innovation = clamp(
    economy.innovation +
      policies.researchFunding * 0.055 +
      agentSignal.innovationBoost * 0.86 -
      resourceStress * 0.018 -
      environment.temperature * 0.24,
    10,
    100
  );

  const resourceSupply = clamp(
    economy.resourceSupply +
      extraction * 1.28 +
      agentSignal.tradeLiquidity * 0.72 -
      populationPressure * 0.74 -
      environment.landUse * 0.018 -
      Math.max(0, environment.temperature - 1) * 0.36,
    5,
    100
  );

  const inequality = clamp(
    economy.inequality +
      extraction * 0.42 +
      (1 - taxation) * 0.36 -
      taxation * 0.55 -
      agentSignal.governanceTrust * 0.48,
    5,
    90
  );

  const employment = clamp(
    economy.employment +
      expansion * 0.42 +
      (productivity - 55) * 0.018 +
      agentSignal.productivityBoost * 0.28 -
      inequality * 0.012,
    20,
    100
  );

  const gdpGrowthRate =
    0.002 +
    (productivity - 50) * 0.0005 +
    innovation * 0.00022 +
    agentSignal.tradeLiquidity * 0.001 -
    environment.pollution * 0.00012 -
    resourceStress * 0.00018;

  const gdp = Math.max(1500, economy.gdp * (1 + gdpGrowthRate));
  const credits = clamp(
    economy.credits +
      gdpGrowthRate * 85 +
      agentSignal.tradeLiquidity * 0.42 -
      inequality * 0.012,
    50,
    400
  );

  return {
    gdp: round(gdp),
    credits: round(credits),
    productivity: round(productivity),
    resourceSupply: round(resourceSupply),
    inequality: round(inequality),
    employment: round(employment),
    innovation: round(innovation)
  };
}
