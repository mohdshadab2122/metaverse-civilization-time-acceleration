# ChronoCivilization Simulator

AI-Based Autonomous Time Acceleration Simulator for Metaverse Civilizations.

This project is a runnable React + TypeScript web app that accelerates virtual time inside a selected metaverse region. It lets researchers observe long-term societal, economic, and environmental changes in compressed timeframes using local AI-style adaptive agents.

## Project Objective

To design an AI-powered simulation engine that accelerates virtual time within selected metaverse regions, allowing researchers to observe long-term societal, economic, and environmental evolution in compressed timeframes for predictive modeling and behavioral experimentation.

## Milestone Mapping

| Milestone | Implementation |
| --- | --- |
| Research Time-Scaling Algorithms | `src/simulation/clock.ts` defines accelerated time scales: x1, x10, x100, and x1000. |
| Design Civilization Sandbox | `CivilizationMap.tsx` visualizes housing, energy, agriculture, industry, research, nature, governance, and data districts. |
| Implement Accelerated Clock Engine | `SimulationEngine.step()` advances the world month by month while the UI controls playback speed. |
| Train AI Societal Agents | `agents.ts` contains adaptive agents that select actions and update learned scores from outcome rewards. |
| Model Economic and Environmental Variables | `economy.ts` and `environment.ts` update GDP, credits, productivity, pollution, emissions, temperature, water, and biodiversity. |
| Create Visualization Dashboard | React components render metrics, charts, policy sliders, event logs, agent status, and map state. |

## Features

- Fully local simulator with no paid API keys or backend required.
- Play, pause, reset, single-step, and speed controls.
- Scenario presets: Balanced Commons, Industrial Surge, Regenerative City, and Research Singularity.
- Policy controls for taxation, green investment, research funding, urban expansion, and resource extraction.
- Six autonomous AI societal agents with adaptive learning scores.
- Economic model for population, GDP, credits, productivity, employment, inequality, and resources.
- Environmental model for emissions, pollution, temperature, biodiversity, renewable energy, water security, and land use.
- Event log for migration waves, research discoveries, pollution stress, resource scarcity, restoration, and drought tests.
- Recharts-powered visualization dashboard.

## Tech Stack

- React
- TypeScript
- Vite
- Recharts
- Lucide React

## Run Locally

```bash
npm install
npm run dev
```

The Vite dev server will print a local URL, usually `http://127.0.0.1:5173/`.

## Build

```bash
npm run build
```

The production files are generated in `dist/`.

## How The AI Agents Work

The app uses local explainable adaptive agents instead of an external AI API. Each agent has a role, possible actions, confidence, influence, and learned scores. During every simulated month:

1. Agents choose actions based on learned score and current urgency.
2. Their combined signal affects economy, environment, governance, infrastructure, trade, and innovation.
3. The simulator calculates a civilization outcome score.
4. Agents update learned scores based on whether the outcome improved.

This makes the project reliable for classroom demos while still showing AI-assisted autonomous behavior.

## AI Assistance Disclosure

This project was created with AI assistance. AI was used to:

- Plan the software architecture.
- Generate the React + TypeScript project structure.
- Design the simulation model.
- Implement adaptive AI societal agents.
- Create the dashboard UI and documentation.
- Verify the app builds successfully.

The final project remains understandable and editable as a normal TypeScript codebase.

## Suggested Screenshots For Submission

- Dashboard at initial state.
- Simulation running at x1000 speed.
- Policy controls changed to show different outcomes.
- Agent panel after several simulated years.
- Charts showing long-term population, economy, and environment trends.

## Important Files

- `src/simulation/engine.ts`: main simulation loop.
- `src/simulation/agents.ts`: AI societal agent training.
- `src/simulation/economy.ts`: economic model.
- `src/simulation/environment.ts`: environmental model.
- `src/components/ClockControls.tsx`: accelerated clock controls.
- `src/components/CivilizationMap.tsx`: metaverse civilization sandbox.
- `src/components/ChartsPanel.tsx`: visualization dashboard.
- `docs/project-report.md`: assignment-style project report.
