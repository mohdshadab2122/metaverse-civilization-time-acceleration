import { Bot, Brain, Target } from "lucide-react";
import type { Agent, SimulationAction } from "../simulation/types";

interface AgentPanelProps {
  agents: Agent[];
  outcomeScore: number;
}

function bestAction(actions: SimulationAction[]): SimulationAction {
  return [...actions].sort((a, b) => b.learnedScore - a.learnedScore)[0];
}

function scoreWidth(score: number): string {
  return `${Math.round(((score + 1) / 2) * 100)}%`;
}

export function AgentPanel({ agents, outcomeScore }: AgentPanelProps) {
  return (
    <section className="panel agent-panel" aria-label="AI societal agents">
      <div className="panel-heading">
        <div>
          <span className="section-label">AI Agents</span>
          <h2>Adaptive Society Layer</h2>
        </div>
        <div className="agent-score">
          <Brain size={17} />
          <strong>{outcomeScore.toFixed(1)}</strong>
        </div>
      </div>

      <div className="agent-list">
        {agents.map((agent) => {
          const topAction = bestAction(agent.actions);

          return (
            <article className="agent-row" key={agent.id}>
              <div className="agent-avatar">
                <Bot size={17} />
              </div>
              <div className="agent-body">
                <div className="agent-title">
                  <strong>{agent.name}</strong>
                  <span>{agent.confidence.toFixed(0)}% confidence</span>
                </div>
                <p>{agent.focus}</p>
                <div className="agent-decision">
                  <Target size={13} />
                  <span>{agent.lastDecision}</span>
                </div>
                <div className="learning-meter" aria-label={`${agent.name} learned score`}>
                  <span style={{ width: scoreWidth(topAction.learnedScore) }} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
