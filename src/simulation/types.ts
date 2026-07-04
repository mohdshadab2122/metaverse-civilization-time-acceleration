export type TimeScale = 1 | 10 | 100 | 1000;

export type AgentRole =
  | "planner"
  | "worker"
  | "scientist"
  | "trader"
  | "environmentalist"
  | "governor";

export type ZoneType =
  | "housing"
  | "energy"
  | "agriculture"
  | "industry"
  | "research"
  | "nature"
  | "governance"
  | "data";

export type EventSeverity = "info" | "success" | "warning" | "critical";

export interface SimDate {
  year: number;
  month: number;
  monthIndex: number;
}

export interface PopulationState {
  total: number;
  growthRate: number;
  happiness: number;
  stability: number;
  education: number;
  health: number;
}

export interface EconomyState {
  gdp: number;
  credits: number;
  productivity: number;
  resourceSupply: number;
  inequality: number;
  employment: number;
  innovation: number;
}

export interface EnvironmentState {
  emissions: number;
  pollution: number;
  temperature: number;
  biodiversity: number;
  energyBalance: number;
  renewableShare: number;
  waterSecurity: number;
  landUse: number;
}

export interface PolicySettings {
  taxation: number;
  greenInvestment: number;
  researchFunding: number;
  urbanExpansion: number;
  resourceExtraction: number;
}

export interface SimulationAction {
  name: string;
  role: AgentRole;
  targetVariable: string;
  expectedImpact: number;
  learnedScore: number;
}

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  focus: string;
  confidence: number;
  actions: SimulationAction[];
  lastDecision: string;
  influence: number;
}

export interface AgentSignal {
  infrastructureQuality: number;
  productivityBoost: number;
  innovationBoost: number;
  tradeLiquidity: number;
  ecologicalStewardship: number;
  governanceTrust: number;
}

export interface MapZone {
  id: string;
  name: string;
  type: ZoneType;
  population: number;
  productivity: number;
  pollution: number;
  energy: number;
  health: number;
  accent: string;
}

export interface EventLogItem {
  id: string;
  dateLabel: string;
  title: string;
  description: string;
  severity: EventSeverity;
}

export interface ChartPoint {
  label: string;
  year: number;
  population: number;
  gdp: number;
  stability: number;
  happiness: number;
  emissions: number;
  pollution: number;
  temperature: number;
  biodiversity: number;
  resources: number;
}

export type ScenarioId = "balanced" | "industrial" | "eco" | "research";

export interface Scenario {
  id: ScenarioId;
  name: string;
  description: string;
  policies: PolicySettings;
}

export interface SimulationState {
  currentDate: SimDate;
  speed: TimeScale;
  isRunning: boolean;
  selectedScenario: ScenarioId;
  population: PopulationState;
  economy: EconomyState;
  environment: EnvironmentState;
  policies: PolicySettings;
  agents: Agent[];
  mapZones: MapZone[];
  eventLog: EventLogItem[];
  chartHistory: ChartPoint[];
  lastOutcomeScore: number;
}

export interface SimulationEngineContract {
  step(state: SimulationState): SimulationState;
}
