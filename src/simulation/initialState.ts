import type {
  Agent,
  ChartPoint,
  MapZone,
  PolicySettings,
  Scenario,
  SimulationState
} from "./types";

export const scenarios: Scenario[] = [
  {
    id: "balanced",
    name: "Balanced Commons",
    description: "Moderate growth with social stability and controlled ecological risk.",
    policies: {
      taxation: 44,
      greenInvestment: 48,
      researchFunding: 52,
      urbanExpansion: 45,
      resourceExtraction: 42
    }
  },
  {
    id: "industrial",
    name: "Industrial Surge",
    description: "Fast economic expansion with higher extraction and environmental pressure.",
    policies: {
      taxation: 31,
      greenInvestment: 24,
      researchFunding: 42,
      urbanExpansion: 68,
      resourceExtraction: 76
    }
  },
  {
    id: "eco",
    name: "Regenerative City",
    description: "Slower expansion focused on biodiversity, renewables, and resilience.",
    policies: {
      taxation: 52,
      greenInvestment: 78,
      researchFunding: 50,
      urbanExpansion: 31,
      resourceExtraction: 22
    }
  },
  {
    id: "research",
    name: "Research Singularity",
    description: "Heavy science funding to test long-term innovation feedback loops.",
    policies: {
      taxation: 47,
      greenInvestment: 42,
      researchFunding: 84,
      urbanExpansion: 46,
      resourceExtraction: 38
    }
  }
];

const initialPolicies: PolicySettings = scenarios[0].policies;

const initialAgents: Agent[] = [
  {
    id: "agent-planner",
    name: "Urban Planner",
    role: "planner",
    focus: "Spatial growth and housing balance",
    confidence: 68,
    influence: 0.82,
    lastDecision: "Allocate smart housing",
    actions: [
      {
        name: "Allocate smart housing",
        role: "planner",
        targetVariable: "stability",
        expectedImpact: 0.72,
        learnedScore: 0.34
      },
      {
        name: "Optimize transit grids",
        role: "planner",
        targetVariable: "productivity",
        expectedImpact: 0.64,
        learnedScore: 0.28
      },
      {
        name: "Limit sprawl",
        role: "planner",
        targetVariable: "landUse",
        expectedImpact: 0.52,
        learnedScore: 0.18
      }
    ]
  },
  {
    id: "agent-worker",
    name: "Labor Coordinator",
    role: "worker",
    focus: "Employment and production capacity",
    confidence: 64,
    influence: 0.76,
    lastDecision: "Coordinate work guilds",
    actions: [
      {
        name: "Coordinate work guilds",
        role: "worker",
        targetVariable: "employment",
        expectedImpact: 0.67,
        learnedScore: 0.32
      },
      {
        name: "Balance wages",
        role: "worker",
        targetVariable: "inequality",
        expectedImpact: 0.48,
        learnedScore: 0.2
      },
      {
        name: "Automate routine labor",
        role: "worker",
        targetVariable: "productivity",
        expectedImpact: 0.58,
        learnedScore: 0.22
      }
    ]
  },
  {
    id: "agent-scientist",
    name: "Research Director",
    role: "scientist",
    focus: "Innovation and adaptive technology",
    confidence: 72,
    influence: 0.86,
    lastDecision: "Train climate models",
    actions: [
      {
        name: "Train climate models",
        role: "scientist",
        targetVariable: "biodiversity",
        expectedImpact: 0.54,
        learnedScore: 0.24
      },
      {
        name: "Prototype fusion farms",
        role: "scientist",
        targetVariable: "energyBalance",
        expectedImpact: 0.74,
        learnedScore: 0.36
      },
      {
        name: "Accelerate education mesh",
        role: "scientist",
        targetVariable: "education",
        expectedImpact: 0.62,
        learnedScore: 0.31
      }
    ]
  },
  {
    id: "agent-trader",
    name: "Market Strategist",
    role: "trader",
    focus: "Credits, trade, and resource liquidity",
    confidence: 61,
    influence: 0.7,
    lastDecision: "Stabilize credit markets",
    actions: [
      {
        name: "Stabilize credit markets",
        role: "trader",
        targetVariable: "credits",
        expectedImpact: 0.6,
        learnedScore: 0.29
      },
      {
        name: "Route scarce materials",
        role: "trader",
        targetVariable: "resourceSupply",
        expectedImpact: 0.5,
        learnedScore: 0.21
      },
      {
        name: "Fund civic cooperatives",
        role: "trader",
        targetVariable: "happiness",
        expectedImpact: 0.44,
        learnedScore: 0.16
      }
    ]
  },
  {
    id: "agent-environmentalist",
    name: "Ecological Guardian",
    role: "environmentalist",
    focus: "Pollution, biodiversity, and water security",
    confidence: 73,
    influence: 0.9,
    lastDecision: "Expand green corridors",
    actions: [
      {
        name: "Expand green corridors",
        role: "environmentalist",
        targetVariable: "biodiversity",
        expectedImpact: 0.76,
        learnedScore: 0.39
      },
      {
        name: "Audit emissions",
        role: "environmentalist",
        targetVariable: "emissions",
        expectedImpact: 0.58,
        learnedScore: 0.27
      },
      {
        name: "Restore water cycles",
        role: "environmentalist",
        targetVariable: "waterSecurity",
        expectedImpact: 0.64,
        learnedScore: 0.31
      }
    ]
  },
  {
    id: "agent-governor",
    name: "Policy Governor",
    role: "governor",
    focus: "Trust, stability, and crisis response",
    confidence: 66,
    influence: 0.8,
    lastDecision: "Negotiate civic charter",
    actions: [
      {
        name: "Negotiate civic charter",
        role: "governor",
        targetVariable: "stability",
        expectedImpact: 0.7,
        learnedScore: 0.35
      },
      {
        name: "Open policy referendums",
        role: "governor",
        targetVariable: "happiness",
        expectedImpact: 0.46,
        learnedScore: 0.19
      },
      {
        name: "Deploy emergency reserves",
        role: "governor",
        targetVariable: "health",
        expectedImpact: 0.56,
        learnedScore: 0.24
      }
    ]
  }
];

const initialZones: MapZone[] = [
  {
    id: "zone-housing",
    name: "Habitat Rings",
    type: "housing",
    population: 82,
    productivity: 58,
    pollution: 26,
    energy: 64,
    health: 74,
    accent: "#14b8a6"
  },
  {
    id: "zone-energy",
    name: "Helio Grid",
    type: "energy",
    population: 28,
    productivity: 76,
    pollution: 38,
    energy: 91,
    health: 68,
    accent: "#f59e0b"
  },
  {
    id: "zone-agriculture",
    name: "Bio Farms",
    type: "agriculture",
    population: 36,
    productivity: 62,
    pollution: 18,
    energy: 54,
    health: 82,
    accent: "#22c55e"
  },
  {
    id: "zone-industry",
    name: "Fabricator Belt",
    type: "industry",
    population: 48,
    productivity: 84,
    pollution: 57,
    energy: 78,
    health: 58,
    accent: "#f97316"
  },
  {
    id: "zone-research",
    name: "Cognition Labs",
    type: "research",
    population: 42,
    productivity: 79,
    pollution: 21,
    energy: 72,
    health: 76,
    accent: "#6366f1"
  },
  {
    id: "zone-nature",
    name: "Green Commons",
    type: "nature",
    population: 12,
    productivity: 42,
    pollution: 12,
    energy: 38,
    health: 93,
    accent: "#16a34a"
  },
  {
    id: "zone-governance",
    name: "Civic Core",
    type: "governance",
    population: 31,
    productivity: 66,
    pollution: 20,
    energy: 57,
    health: 79,
    accent: "#0ea5e9"
  },
  {
    id: "zone-data",
    name: "Data Center Array",
    type: "data",
    population: 18,
    productivity: 88,
    pollution: 33,
    energy: 86,
    health: 71,
    accent: "#ec4899"
  }
];

const initialChartPoint: ChartPoint = {
  label: "Y242",
  year: 242,
  population: 1.28,
  gdp: 4.7,
  stability: 72,
  happiness: 69,
  emissions: 42,
  pollution: 31,
  temperature: 1.2,
  biodiversity: 70,
  resources: 72
};

export const initialState: SimulationState = {
  currentDate: {
    year: 242,
    month: 0,
    monthIndex: 0
  },
  speed: 100,
  isRunning: false,
  selectedScenario: "balanced",
  population: {
    total: 1280000,
    growthRate: 1.4,
    happiness: 69,
    stability: 72,
    education: 64,
    health: 76
  },
  economy: {
    gdp: 4700,
    credits: 128,
    productivity: 68,
    resourceSupply: 72,
    inequality: 34,
    employment: 81,
    innovation: 58
  },
  environment: {
    emissions: 42,
    pollution: 31,
    temperature: 1.2,
    biodiversity: 70,
    energyBalance: 76,
    renewableShare: 44,
    waterSecurity: 73,
    landUse: 46
  },
  policies: initialPolicies,
  agents: initialAgents,
  mapZones: initialZones,
  eventLog: [
    {
      id: "event-start",
      dateLabel: "Jan 0242",
      title: "Simulation initialized",
      description:
        "Metaverse region Nexus-7 entered accelerated observation mode with six autonomous societal agents.",
      severity: "info"
    }
  ],
  chartHistory: [initialChartPoint],
  lastOutcomeScore: 69.5
};

export function cloneInitialState(): SimulationState {
  return structuredClone(initialState);
}

export function getScenarioPolicies(id: SimulationState["selectedScenario"]): PolicySettings {
  return scenarios.find((scenario) => scenario.id === id)?.policies ?? scenarios[0].policies;
}
