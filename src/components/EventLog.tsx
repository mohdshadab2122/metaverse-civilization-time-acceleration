import { BellRing } from "lucide-react";
import type { EventLogItem } from "../simulation/types";

interface EventLogProps {
  events: EventLogItem[];
}

export function EventLog({ events }: EventLogProps) {
  return (
    <section className="panel event-panel" aria-label="Simulation event log">
      <div className="panel-heading">
        <div>
          <span className="section-label">Event Log</span>
          <h2>Observed Changes</h2>
        </div>
        <BellRing size={18} />
      </div>

      <ol className="event-list">
        {events.map((event) => (
          <li className={`event-item ${event.severity}`} key={event.id}>
            <time>{event.dateLabel}</time>
            <div>
              <strong>{event.title}</strong>
              <p>{event.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
