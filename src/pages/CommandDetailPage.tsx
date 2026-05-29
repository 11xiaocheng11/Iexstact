import { Copy, ShieldAlert } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CommandCard from "@/components/CommandCard";
import SystemBadge from "@/components/SystemBadge";
import { commandEntries, getCrossPlatformComparisons, getRelatedCommands, riskMeta, systemMeta } from "@/lib/commands";

export default function CommandDetailPage() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const command = useMemo(() => commandEntries.find((entry) => entry.slug === slug), [slug]);

  if (!command) {
    return (
      <main className="container px-4 py-20 text-center md:px-6">
        <div className="glass-panel mx-auto max-w-2xl p-10">
          <h1 className="text-3xl font-semibold text-[var(--text-primary)]">未找到这个命令</h1>
          <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
            当前数据集中不存在该命令，可能是链接失效，或者这条命令还未收录进第一版。
          </p>
          <Link
            to="/commands"
            className="mt-6 inline-flex rounded-full px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition hover:opacity-90"
            style={{ background: "var(--accent-primary)" }}
          >
            返回命令库
          </Link>
        </div>
      </main>
    );
  }

  const relatedCommands = getRelatedCommands(command).slice(0, 3);
  const comparisons = getCrossPlatformComparisons(command);
  const risk = riskMeta[command.riskLevel];

  const copySyntax = async () => {
    await navigator.clipboard.writeText(command.syntax);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <main className="container px-4 py-8 md:px-6 md:py-12">
      <section className="glass-panel overflow-hidden p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-5">
            <Link to="/commands" className="tag-chip hover:border-emerald-400/40 hover:text-white">
              返回命令库
            </Link>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="rounded-2xl border px-4 py-2 text-2xl font-semibold md:text-4xl"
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
              <p className="text-sm leading-8 text-[var(--text-muted)] md:text-base">{command.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {command.operatingSystems.map((system) => (
                <SystemBadge key={system} system={system} active />
              ))}
            </div>
          </div>

          <div className="w-full max-w-sm rounded-3xl border border-amber-400/30 bg-amber-400/10 p-5 text-sm text-amber-700 dark:text-amber-50">
            <div className="flex items-center gap-3">
              <ShieldAlert className="h-5 w-5 text-amber-400" />
              <span className="font-semibold">{risk.label}</span>
            </div>
            <p className="mt-3 leading-7 text-inherit/80">{risk.description}</p>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <div className="glass-panel p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">命令语法</p>
                <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">直接复制基础写法</h2>
              </div>
              <button
                type="button"
                onClick={copySyntax}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm text-[var(--text-primary)] transition hover:border-[color:var(--accent-primary)] hover:bg-[var(--accent-soft)]"
              >
                <Copy className="h-4 w-4" />
                {copied ? "已复制" : "复制语法"}
              </button>
            </div>
            <pre className="mt-6 overflow-x-auto rounded-3xl border border-[color:var(--border-muted)] bg-[var(--code-bg)] p-5 text-sm text-[var(--accent-primary)]">
              <code>{command.syntax}</code>
            </pre>
          </div>

          <div className="glass-panel p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">常用参数</p>
            <div className="mt-5 space-y-4">
              {command.parameters.length > 0 ? (
                command.parameters.map((parameter) => (
                  <div key={parameter.flag} className="rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-5">
                    <p className="font-mono text-sm text-[var(--accent-primary)]">{parameter.flag}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">{parameter.description}</p>
                  </div>
                ))
              ) : (
                <p className="rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-5 text-sm text-[var(--text-muted)]">
                  这个命令在第一版中没有拆分额外参数说明。
                </p>
              )}
            </div>
          </div>

          <div className="glass-panel p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">使用示例</p>
            <div className="mt-5 space-y-4">
              {command.examples.map((example) => (
                <div key={example.command} className="rounded-3xl border border-[color:var(--border-muted)] bg-[var(--code-bg)] p-5">
                  <pre className="overflow-x-auto text-sm text-[var(--accent-primary)]">
                    <code>{example.command}</code>
                  </pre>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{example.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">同功能跨平台对照</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {comparisons.map((item) => (
                <div key={item.system} className="rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{systemMeta[item.system].label}</p>
                    <SystemBadge system={item.system} active={item.available} />
                  </div>
                  <p className="mt-4 font-mono text-sm text-[var(--accent-primary)]">{item.name}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{item.description}</p>
                  {item.slug && item.slug !== command.slug && (
                    <Link to={`/commands/${item.slug}`} className="mt-4 inline-flex text-sm text-[var(--accent-primary)] transition hover:opacity-80">
                      查看该系统条目
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">注意事项</p>
            <div className="mt-5 space-y-3">
              {command.notes.map((note) => (
                <div key={note} className="rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-4 text-sm leading-7 text-[var(--text-muted)]">
                  {note}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">相关命令</p>
            <div className="mt-5 space-y-4">
              {relatedCommands.length > 0 ? (
                relatedCommands.map((item) => <CommandCard key={item.id} command={item} />)
              ) : (
                <p className="rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-4 text-sm text-[var(--text-muted)]">
                  暂未配置相关命令推荐。
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
