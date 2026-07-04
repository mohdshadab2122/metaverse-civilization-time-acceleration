import { assessOutcome, getAgentSignal, trainAgents } from "./agents";
import { advanceOneMonth, formatSimDate } from "./clock";
import { updateEconomy } from "./economy";
import { updateEnvironment } from "./environment";
import type {
  ChartPoint,
  EventLogItem,
  MapZone,
  PopulationState,
  SimulationEngineContract,
  SimulationState
} from "./types";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number, digits = 1): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function calculatePopulation(state: SimulationState): PopulationState {
  const { population, economy, environment, policies } = state;
  const governanceTrust = getAgentSignal(state).governanceTrust;
  const resourceShortage = Math.max(0, 55 - economy.resourceSupply);
  const climateStress = environment.pollution * 0.012 + Math.max(0, environment.temperature - 1) * 0.45;

  const happiness = clamp(
    population.happiness +
      (economy.employment - 78) * 0.018 +
      (economy.credits - 120) * 0.006 +
      policies.greenInvestment * 0.01 +
      governanceTrust * 0.34 -
      economy.inequality * 0.024 -
      climateStress * 0.24,
    5,
    100
  );

  const stability = clamp(
    population.stability +
      governanceTrust * 0.42 +
      (economy.employment - 75) * 0.015 +
      policies.taxation * 0.006 -
      economy.inequality * 0.022 -
      resourceShortage * 0.026 -
      environment.pollution * 0.008,
    5,
    100
  );

  const education = clamp(
    population.education +
      policies.researchFunding * 0.035 +
      economy.innovation * 0.012 -
      resourceShortage * 0.012,
    10,
    100
  );

  const health = clamp(
    population.health +
      environment.waterSecurity * 0.012 +
      policies.greenInvestment * 0.014 -
      environment.pollution * 0.026 -
      Math.max(0, environment.temperature - 1) * 0.34,
    5,
    100
  );

  const monthlyGrowth =
    0.035 +
    health * 0.00055 +
    happiness * 0.00036 +
    policies.urbanExpansion * 0.0005 -
    resourceShortage * 0.0008 -
    environment.pollution * 0.00022 -
    Math.max(0, environment.temperature - 1) * 0.0012;

  return {
    total: Math.round(population.total * (1 + monthlyGrowth / 100)),
    growthRate: round(monthlyGrowth * 12, 2),
    happiness: round(happiness),
    stability: round(stability),
    education: round(education),
    health: round(health)
  };
}

function updateMapZones(state: SimulationState): MapZone[] {
  return state.mapZones.map((zone) => {
    const typeBoost: Partial<Record<MapZone["type"], number>> = {
      housing: state.policies.urbanExpansion * 0.018,
      energy: state.environment.renewableShare * 0.016,
      agriculture: state.environment.waterSecurity * 0.014,
      industry: state.economy.productivity * 0.014,
      research: state.economy.innovation * 0.018,
      nature: state.environment.biodiversity * 0.015,
      governance: state.population.stability * 0.014,
      data: state.economy.innovation * 0.015
    };

    const pollutionPressure =
      zone.type === "industry" || zone.type === "energy" || zone.type === "data"
        ? state.environment.emissions * 0.018
        : state.environment.pollution * 0.01;

    const natureRecovery = zone.type === "nature" || zone.type === "agriculture" ? 0.42 : 0.18;

    return {
      ...zone,
      population: round(
        clamp(zone.population + state.population.growthRate * 0.14 + state.policies.urbanExpansion * 0.01, 4, 100)
      ),
      productivity: round(
        clamp(zone.productivity + (typeBoost[zone.type] ?? 0.1) + state.economy.productivity * 0.004, 8, 100)
      ),
      pollution: round(
        clamp(zone.pollution + pollutionPressure - state.policies.greenInvestment * 0.012 - natureRecovery, 1, 100)
      ),
      energy: round(
        clamp(zone.energy + state.environment.energyBalance * 0.008 + state.environment.renewableShare * 0.008, 5, 100)
      ),
      health: round(
        clamp(zone.health + state.population.health * 0.006 - zone.pollution * 0.012, 5, 100)
      )
    };
  });
}

function makeChartPoint(state: SimulationState): ChartPoint {
  return {
    label: formatSimDate(state.currentDate),
    year: state.currentDate.year,
    population: round(state.population.total / 1_000_000, 2),
    gdp: round(state.economy.gdp / 1000, 2),
    stability: state.population.stability,
    happiness: state.population.happiness,
    emissions: state.environment.emissions,
    pollution: state.environment.pollution,
    temperature: state.environment.temperature,
    biodiversity: state.environment.biodiversity,
    resources: state.economy.resourceSupply
  };
}

function addEvent(
  events: EventLogItem[],
  state: SimulationState,
  title: string,
  description: string,
  severity: EventLogItem["severity"]
): EventLogItem[] {
  return [
    {
      id: `${state.currentDate.monthIndex}-${title.toLowerCase().replace(/\s+/g, "-")}`,
      dateLabel: formatSimDate(state.currentDate),
      title,
      description,
      severity
    },
    ...events
  ].slice(0, 12);
}

function applyScenarioEvents(state: SimulationState): SimulationState {
  let next = { ...state, eventLog: [...state.eventLog] };
  const month = next.currentDate.monthIndex;

  if (month > 0 && month % 17 === 0) {
    next = {
      ...next,
      population: {
        ...next.population,
        total: Math.round(next.population.total * 1.012),
        happiness: clamp(next.population.happiness - 1.2, 5, 100)
      },
      economy: {
        ...next.economy,
        resourceSupply: clamp(next.economy.resourceSupply - 2.2, 5, 100)
      },
      eventLog: addEvent(
        next.eventLog,
        next,
        "Migration wave",
        "New citizens arrived from adjacent metaverse regions, increasing labor capacity and resource demand.",
        "info"
      )
    };
  }

  if (month > 0 && next.policies.researchFunding > 70 && month % 9 === 0) {
    next = {
      ...next,
      economy: {
        ...next.economy,
        innovation: clamp(next.economy.innovation + 3.4, 10, 100),
        productivity: clamp(next.economy.productivity + 1.6, 20, 100)
      },
      eventLog: addEvent(
        next.eventLog,
        next,
        "Autonomous discovery",
        "Research agents discovered a new optimization pattern for infrastructure and climate prediction.",
        "success"
      )
    };
  }

  if (next.environment.pollution > 58 && month % 5 === 0) {
    next = {
      ...next,
      population: {
        ...next.population,
        health: clamp(next.population.health - 2.4, 5, 100),
        happiness: clamp(next.population.happiness - 1.8, 5, 100)
      },
      eventLog: addEvent(
        next.eventLog,
        next,
        "Smog threshold crossed",
        "Pollution exceeded the civic comfort limit, reducing public health and satisfaction.",
        "warning"
      )
    };
  }

  if (next.economy.resourceSupply < 32 && month % 4 === 0) {
    next = {
      ...next,
      population: {
        ...next.population,
        stability: clamp(next.population.stability - 2.8, 5, 100)
      },
      economy: {
        ...next.economy,
        credits: clamp(next.economy.credits - 4.6, 50, 400)
      },
      eventLog: addEvent(
        next.eventLog,
        next,
        "Resource scarcity alert",
        "Material shortages disrupted trade and lowered institutional stability.",
        "critical"
      )
    };
  }

  if (next.policies.greenInvestment > 68 && month % 8 === 0) {
    next = {
      ...next,
      environment: {
        ...next.environment,
        biodiversity: clamp(next.environment.biodiversity + 2.1, 1, 100),
        waterSecurity: clamp(next.environment.waterSecurity + 1.4, 5, 100)
      },
      eventLog: addEvent(
        next.eventLog,
        next,
        "Habitat restoration",
        "Green investment restored ecological corridors and improved water recycling capacity.",
        "success"
      )
    };
  }

  if (month > 0 && month % 23 === 5) {
    next = {
      ...next,
      environment: {
        ...next.environment,
        waterSecurity: clamp(next.environment.waterSecurity - 3.6, 5, 100),
        temperature: round(clamp(next.environment.temperature + 0.06, 0.2, 5.8), 2)
      },
      eventLog: addEvent(
        next.eventLog,
        next,
        "Synthetic drought",
        "A climate stress test reduced water availability to measure civilization resilience.",
        "warning"
      )
    };
  }

  return next;
}

export const SimulationEngine: SimulationEngineContract = {
  step(state) {
    const nextDate = advanceOneMonth(state.currentDate);
    const agentSignal = getAgentSignal(state);
    const economy = updateEconomy(state, agentSignal);
    const environment = updateEnvironment(state, economy, agentSignal);

    let nextState: SimulationState = {
      ...state,
      currentDate: nextDate,
      economy,
      environment
    };

    nextState = {
      ...nextState,
      population: calculatePopulation(nextState)
    };

    nextState = {
      ...nextState,
      mapZones: updateMapZones(nextState)
    };

    nextState = applyScenarioEvents(nextState);

    const trainedAgents = trainAgents(nextState);
    const outcome = assessOutcome(nextState);
    const chartPoint = makeChartPoint(nextState);

    return {
      ...nextState,
      agents: trainedAgents,
      lastOutcomeScore: outcome,
      chartHistory: [...nextState.chartHistory, chartPoint].slice(-72)
    };
  }
};
