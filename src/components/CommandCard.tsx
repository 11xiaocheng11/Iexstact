import { ArrowRight, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import type { CommandEntry } from "@/lib/commands";
import { riskMeta } from "@/lib/commands";
import SystemBadge from "@/components/SystemBadge";

interface CommandCardProps {
  command: CommandEntry;
}

export default function CommandCard({ command }: CommandCardProps) {
  const risk = riskMeta[command.riskLevel];

  return (
    <Link
      to={`/commands/${command.slug}`}
      className="group glass-panel block h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span
              className="rounded-xl border px-3 py-1 text-base font-semibold"
              style={{
                borderColor: "var(--accent-primary)",
                background: "var(--accent-soft)",
                color: "var(--text-primary)",
              }}
            >
              {command.name}
            </span>
            <span className="tag-chip">{command.category}</span>
          </div>
          <p className="text-sm leading-7 text-[var(--text-muted)]">{command.description}</p>
        </div>
        <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[var(--text-subtle)] transition group-hover:translate-x-1 group-hover:text-[var(--accent-primary)]" />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {command.operatingSystems.map((system) => (
          <SystemBadge key={system} system={system} />
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[color:var(--border-muted)] pt-4 text-xs text-[var(--text-subtle)]">
        <span className="inline-flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-amber-400" />
          {risk.label}
        </span>
        <span className="line-clamp-1 font-mono text-[var(--accent-primary)]">{command.syntax}</span>
      </div>
    </Link>
  );
}
