import { Filter, SearchX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CommandCard from "@/components/CommandCard";
import FilterSidebar from "@/components/FilterSidebar";
import { commandEntries, filterCommands, getCategories } from "@/lib/commands";
import { supabase } from "@/lib/supabase";
import { useCommandStore } from "@/store/useCommandStore";
import { useAuthStore } from "@/store/useAuthStore";

interface RecentSearchRecord {
  id: string;
  query: string;
  operating_system: "macos" | "windows" | "linux" | null;
  result_count: number;
  created_at: string;
}

export default function CommandsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filters, hydrateFromSearchParams, resetFilters, setCategory, setQuery, setRisk, setSystem } = useCommandStore();
  const { user } = useAuthStore();
  const [recentSearches, setRecentSearches] = useState<RecentSearchRecord[]>([]);
  const lastSavedKey = useRef("");

  useEffect(() => {
    hydrateFromSearchParams(searchParams);
  }, [hydrateFromSearchParams, searchParams]);

  useEffect(() => {
    const nextParams = new URLSearchParams();

    if (filters.query.trim()) {
      nextParams.set("q", filters.query.trim());
    }
    if (filters.system !== "all") {
      nextParams.set("system", filters.system);
    }
    if (filters.category !== "全部") {
      nextParams.set("category", filters.category);
    }
    if (filters.risk !== "all") {
      nextParams.set("risk", filters.risk);
    }

    const currentString = searchParams.toString();
    const nextString = nextParams.toString();
    if (currentString !== nextString) {
      setSearchParams(nextParams, { replace: true });
    }
  }, [filters, searchParams, setSearchParams]);

  const filteredCommands = useMemo(() => filterCommands(commandEntries, filters), [filters]);
  const categories = useMemo(() => getCategories(commandEntries), []);

  useEffect(() => {
    const loadRecentSearches = async () => {
      if (!user) {
        setRecentSearches([]);
        return;
      }

      const { data } = await supabase
        .from("recent_searches")
        .select("id, query, operating_system, result_count, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(8);

      const uniqueSearches = new Map<string, RecentSearchRecord>();
      ((data as RecentSearchRecord[] | null) ?? []).forEach((item) => {
        const key = `${item.query}-${item.operating_system ?? "all"}`;
        if (!uniqueSearches.has(key)) {
          uniqueSearches.set(key, item);
        }
      });

      setRecentSearches(Array.from(uniqueSearches.values()).slice(0, 6));
    };

    void loadRecentSearches();
  }, [user]);

  useEffect(() => {
    if (!user || !filters.query.trim()) {
      return;
    }

    const saveKey = `${filters.query.trim()}-${filters.system}-${filteredCommands.length}`;
    if (lastSavedKey.current === saveKey) {
      return;
    }

    const timer = window.setTimeout(async () => {
      lastSavedKey.current = saveKey;
      await supabase.from("recent_searches").insert({
        user_id: user.id,
        query: filters.query.trim(),
        operating_system: filters.system === "all" ? null : filters.system,
        result_count: filteredCommands.length,
      });
    }, 500);

    return () => window.clearTimeout(timer);
  }, [filteredCommands.length, filters.query, filters.system, user]);

  return (
    <main className="container px-4 py-8 md:px-8 md:py-10">
      <section className="glass-panel overflow-hidden p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="tag-chip" style={{ borderColor: "var(--accent-primary)", background: "var(--accent-soft)", color: "var(--text-primary)" }}>
              命令检索
            </span>
            <h1 className="text-3xl font-semibold text-[var(--text-primary)] md:text-4xl">
              把所有常见命令放进一个可筛、可查、可对比的列表
            </h1>
            <p className="text-sm leading-7 text-[var(--text-muted)] md:text-base">
              关键词会同时匹配命令名、别名、用途描述与分类。你可以配合系统筛选和风险等级快速缩小范围，尽量少走弯路。
            </p>
          </div>
          <div className="rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-5 text-sm text-[var(--text-muted)]">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">当前状态</p>
            <p className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">{filteredCommands.length}</p>
            <p className="mt-2 leading-7 text-[var(--text-muted)]">条命令命中当前条件，可继续筛选或进入详情页查看语法示例。</p>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <FilterSidebar
          filters={filters}
          categories={categories}
          total={filteredCommands.length}
          onQueryChange={setQuery}
          onSystemChange={setSystem}
          onCategoryChange={setCategory}
          onRiskChange={setRisk}
          onReset={() => {
            resetFilters();
            setSearchParams(new URLSearchParams(), { replace: true });
          }}
        />

        <div className="space-y-5">
          <div className="flex flex-col gap-3 rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-5 text-sm text-[var(--text-muted)] md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <Filter className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>{filters.query.trim() ? `关键词 “${filters.query.trim()}” 的检索结果` : "显示全部内置命令"}</span>
            </div>
            <Link to="/" className="text-[var(--accent-primary)] transition hover:opacity-80">
              返回首页重新探索
            </Link>
          </div>

          {user && recentSearches.length > 0 && (
            <div className="rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">最近搜索</p>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">登录后会自动记录最近搜索，方便你回到常用排障路径。</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {recentSearches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      const params = new URLSearchParams();
                      params.set("q", item.query);
                      if (item.operating_system) {
                        params.set("system", item.operating_system);
                      }
                      hydrateFromSearchParams(params);
                      setSearchParams(params, { replace: true });
                    }}
                    className="rounded-full border border-[color:var(--border-muted)] bg-[var(--panel-bg)] px-4 py-2 text-sm text-[var(--text-primary)] transition hover:border-[color:var(--accent-primary)] hover:bg-[var(--accent-soft)]"
                  >
                    {item.query}
                    {item.operating_system ? ` · ${item.operating_system}` : ""}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredCommands.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredCommands.map((command) => (
                <CommandCard key={command.id} command={command} />
              ))}
            </div>
          ) : (
            <div className="glass-panel flex min-h-[320px] flex-col items-center justify-center p-8 text-center">
              <SearchX className="h-10 w-10 text-[var(--text-subtle)]" />
              <h2 className="mt-5 text-2xl font-semibold text-[var(--text-primary)]">没有找到匹配命令</h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[var(--text-muted)]">
                你可以试试更短的关键词，比如 `dns`、`文件`、`权限`，或者清空系统与风险筛选后重新搜索。
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {[
                  { label: "搜索 curl", query: "curl" },
                  { label: "查看网络诊断", category: "网络诊断" },
                  { label: "仅看 Windows", system: "windows" },
                ].map((item) => {
                  const params = new URLSearchParams();
                  if (item.query) {
                    params.set("q", item.query);
                  }
                  if (item.category) {
                    params.set("category", item.category);
                  }
                  if (item.system) {
                    params.set("system", item.system);
                  }
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        hydrateFromSearchParams(params);
                        setSearchParams(params, { replace: true });
                      }}
                      className="pill-button"
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
