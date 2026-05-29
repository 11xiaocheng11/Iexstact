import { systemMeta } from "@/lib/commands";
import type { OperatingSystem } from "@/lib/commands";

interface SystemBadgeProps {
  system: OperatingSystem;
  active?: boolean;
}

export default function SystemBadge({ system, active = false }: SystemBadgeProps) {
  const meta = systemMeta[system];

  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        active
          ? "text-[var(--text-primary)]"
          : "text-[var(--text-muted)]",
      ].join(" ")}
      style={{
        borderColor: active ? "var(--accent-primary)" : "var(--border-muted)",
        background: active ? "var(--accent-soft)" : "var(--panel-soft)",
      }}
    >
      {meta.label}
    </span>
  );
}
