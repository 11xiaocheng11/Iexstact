import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  large?: boolean;
}

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "搜索命令、用途或别名",
  large = false,
}: SearchBarProps) {
  return (
    <div
      className={[
        "flex items-center gap-3 rounded-2xl border px-4 shadow-[var(--shadow-soft)]",
        large ? "min-h-16" : "min-h-14",
      ].join(" ")}
      style={{
        borderColor: "var(--border-strong)",
        background: "var(--panel-bg)",
        color: "var(--text-primary)",
      }}
    >
      <Search className="h-5 w-5 text-[var(--accent-primary)]" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            onSubmit?.();
          }
        }}
        placeholder={placeholder}
        className="h-full flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)] md:text-base"
        aria-label="搜索命令"
      />
      <button
        type="button"
        onClick={onSubmit}
        className="rounded-full px-4 py-2 text-sm font-semibold text-[var(--accent-foreground)] transition hover:opacity-90"
        style={{ background: "var(--accent-primary)" }}
      >
        搜索
      </button>
    </div>
  );
}
