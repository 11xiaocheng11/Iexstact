import type { CommandFilters, CommandRisk, OperatingSystem } from "@/lib/commands";
import { riskMeta, systemMeta } from "@/lib/commands";

interface FilterSidebarProps {
  filters: CommandFilters;
  categories: string[];
  total: number;
  onQueryChange: (value: string) => void;
  onSystemChange: (system: OperatingSystem | "all") => void;
  onCategoryChange: (category: string) => void;
  onRiskChange: (risk: CommandRisk | "all") => void;
  onReset: () => void;
}

export default function FilterSidebar({
  filters,
  categories,
  total,
  onQueryChange,
  onSystemChange,
  onCategoryChange,
  onRiskChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="glass-panel sticky top-6 space-y-8 p-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.32em] text-[var(--accent-primary)]">过滤器</p>
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">精准定位命令</h2>
        <p className="text-sm leading-6 text-[var(--text-muted)]">当前共匹配 {total} 条命令，可按系统、分类与风险继续缩小范围。</p>
      </div>

      <label className="space-y-3 text-sm text-[var(--text-primary)]">
        <span className="block text-xs uppercase tracking-[0.28em] text-[var(--text-subtle)]">关键词</span>
        <input
          value={filters.query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="例如：curl、dns、权限"
          className="w-full rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-subtle)] focus:border-[color:var(--accent-primary)]"
        />
      </label>

      <div className="space-y-3">
        <span className="block text-xs uppercase tracking-[0.28em] text-[var(--text-subtle)]">操作系统</span>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => onSystemChange("all")}
            className={[
              "w-full rounded-2xl border px-4 py-3 text-left transition",
              filters.system === "all"
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)]",
            ].join(" ")}
            style={{
              borderColor: filters.system === "all" ? "var(--accent-primary)" : "var(--border-muted)",
              background: filters.system === "all" ? "var(--accent-soft)" : "var(--panel-soft)",
            }}
          >
            <div className="flex items-center justify-between gap-3 text-sm font-medium">
              <span>全部系统</span>
              <span className="text-xs text-[var(--text-subtle)]">{filters.system === "all" ? "已选中" : "点击筛选"}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-[var(--text-subtle)]">清除当前系统限制，查看所有已收录系统中的命令。</p>
          </button>
          {Object.entries(systemMeta).map(([system, meta]) => {
            const active = filters.system === system;
            return (
              <button
                type="button"
                key={system}
                onClick={() => onSystemChange(system as OperatingSystem)}
                className={[
                  "w-full rounded-2xl border px-4 py-3 text-left transition",
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)]",
                ].join(" ")}
                style={{
                  borderColor: active ? "var(--accent-primary)" : "var(--border-muted)",
                  background: active ? "var(--accent-soft)" : "var(--panel-soft)",
                }}
              >
                <div className="flex items-center justify-between gap-3 text-sm font-medium">
                  <span>{meta.label}</span>
                  <span className="text-xs text-[var(--text-subtle)]">{active ? "已选中" : "点击筛选"}</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-[var(--text-subtle)]">{meta.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <span className="block text-xs uppercase tracking-[0.28em] text-[var(--text-subtle)]">分类</span>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = filters.category === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={[
                  "rounded-full border px-3 py-2 text-xs transition",
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)]",
                ].join(" ")}
                style={{
                  borderColor: active ? "var(--accent-primary)" : "var(--border-muted)",
                  background: active ? "var(--accent-soft)" : "var(--panel-soft)",
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <span className="block text-xs uppercase tracking-[0.28em] text-[var(--text-subtle)]">风险等级</span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onRiskChange("all")}
            className={[
              "rounded-full border px-3 py-2 text-xs transition",
              filters.risk === "all"
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)]",
            ].join(" ")}
            style={{
              borderColor: filters.risk === "all" ? "var(--accent-primary)" : "var(--border-muted)",
              background: filters.risk === "all" ? "var(--accent-soft)" : "var(--panel-soft)",
            }}
          >
            全部
          </button>
          {Object.entries(riskMeta).map(([risk, meta]) => {
            const active = filters.risk === risk;
            return (
              <button
                key={risk}
                type="button"
                onClick={() => onRiskChange(risk as CommandRisk)}
                className={[
                  "rounded-full border px-3 py-2 text-xs transition",
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)]",
                ].join(" ")}
                style={{
                  borderColor: active ? "var(--accent-primary)" : "var(--border-muted)",
                  background: active ? "var(--accent-soft)" : "var(--panel-soft)",
                }}
                title={meta.description}
              >
                {meta.label}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="w-full rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition hover:border-[color:var(--accent-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
      >
        重置所有筛选
      </button>
    </aside>
  );
}
