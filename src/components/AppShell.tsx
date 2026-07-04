import { Boxes, GraduationCap } from "lucide-react";
import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-lockup" aria-label="ChronoCivilization Simulator">
          <div className="brand-mark">
            <Boxes size={24} strokeWidth={2.2} />
          </div>
          <div>
            <h1>ChronoCivilization Simulator</h1>
            <p>AI-powered autonomous time acceleration for metaverse civilizations</p>
          </div>
        </div>

        <div className="assignment-chip">
          <GraduationCap size={16} />
          College project build
        </div>
      </header>

      {children}
    </div>
  );
}
