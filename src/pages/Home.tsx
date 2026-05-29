import { ArrowRight, Binary, FolderTree, Network, ShieldAlert, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CommandCard from "@/components/CommandCard";
import SearchBar from "@/components/SearchBar";
import { commandEntries, getFeaturedCommands, systemMeta } from "@/lib/commands";
import { supabase } from "@/lib/supabase";
import { useCommandStore } from "@/store/useCommandStore";
import type { OperatingSystem } from "@/lib/commands";

const quickHighlights = [
  {
    icon: FolderTree,
    title: "文件与目录",
    description: "快速查找 ls、dir、find、du 这类高频文件管理命令。",
  },
  {
    icon: Network,
    title: "网络排障",
    description: "收录 curl、ping、nslookup、ipconfig 等跨平台排查命令。",
  },
  {
    icon: ShieldAlert,
    title: "高风险提醒",
    description: "对 chmod 等可能改权限或影响系统的命令做清晰标识。",
  },
];

const categories = ["文件管理", "网络诊断", "进程监控", "系统信息", "权限控制", "文本处理"];

export default function Home() {
  const navigate = useNavigate();
  const { setQuery, resetFilters, setSystem, setCategory } = useCommandStore();
  const [searchText, setSearchText] = useState("");
  const [communityPreview, setCommunityPreview] = useState<
    Array<{ id: string; title: string; command_name: string; operating_system: string }>
  >([]);
  const featuredCommands = useMemo(() => getFeaturedCommands(6), []);

  useEffect(() => {
    const loadCommunityPreview = async () => {
      const { data } = await supabase
        .from("community_posts")
        .select("id, title, command_name, operating_system")
        .order("created_at", { ascending: false })
        .limit(3);

      setCommunityPreview((data as Array<{ id: string; title: string; command_name: string; operating_system: string }> | null) ?? []);
    };

    void loadCommunityPreview();
  }, []);

  const handleSearch = () => {
    resetFilters();
    setQuery(searchText);

    const params = new URLSearchParams();
    if (searchText.trim()) {
      params.set("q", searchText.trim());
    }

    navigate(`/commands${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const handleSystemJump = (system: OperatingSystem) => {
    resetFilters();
    setSystem(system);
    navigate(`/commands?system=${system}`);
  };

  const handleCategoryJump = (category: string) => {
    resetFilters();
    setCategory(category);
    navigate(`/commands?category=${encodeURIComponent(category)}`);
  };

  return (
    <main className="relative overflow-hidden pb-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.18),transparent_30%),radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.14),transparent_20%)]" />
      <div className="container px-4 pt-8 md:px-8">
        <section className="grid gap-6 pb-24 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:pt-12">
          <div className="glass-panel terminal-grid overflow-hidden p-8 md:p-10">
            <div className="max-w-3xl space-y-8">
              <span
                className="tag-chip"
                style={{
                  borderColor: "var(--accent-primary)",
                  background: "var(--accent-soft)",
                  color: "var(--text-primary)",
                }}
              >
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                把不同系统的命令装进一个好用的搜索入口
              </span>
              <div className="space-y-5">
                <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-[var(--text-primary)] md:text-6xl">
                  搜索 <span className="text-[var(--accent-primary)]">macOS / Windows / Linux</span> 常见命令
                </h2>
                <p className="max-w-2xl text-sm leading-8 text-[var(--text-muted)] md:text-base">
                  终端命令太多、系统差异太大、AI 回答又不一定稳定，那就先做一个可以直接查、直接筛、直接看示例的跨平台命令库。第一版优先解决“命令找不到”和“适用系统不明确”这两个痛点。
                </p>
              </div>

              <div className="space-y-4">
                <SearchBar value={searchText} onChange={setSearchText} onSubmit={handleSearch} large />
                <div className="flex flex-wrap gap-3 text-sm text-[var(--text-muted)]">
                  <button type="button" className="pill-button" onClick={() => handleSystemJump("macos")}>
                    macOS 常用命令
                  </button>
                  <button type="button" className="pill-button" onClick={() => handleSystemJump("windows")}>
                    Windows 排障命令
                  </button>
                  <button type="button" className="pill-button" onClick={() => handleSystemJump("linux")}>
                    Linux 服务器命令
                  </button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {quickHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl border p-5"
                    style={{ borderColor: "var(--border-muted)", background: "var(--card-soft)" }}
                  >
                    <item.icon className="h-5 w-5 text-[var(--accent-primary)]" />
                    <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-panel p-6 md:p-7">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-subtle)]">支持系统</p>
              <div className="mt-5 space-y-4">
                {Object.entries(systemMeta).map(([key, meta]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSystemJump(key as OperatingSystem)}
                    className="w-full rounded-3xl border p-4 text-left transition hover:opacity-90"
                    style={{ borderColor: "var(--border-muted)", background: "var(--panel-soft)" }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-lg font-semibold text-[var(--text-primary)]">{meta.label}</p>
                        <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">{meta.description}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-[var(--text-subtle)]" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="glass-panel h-full p-6">
                <p className="text-3xl font-semibold text-[var(--text-primary)]">{commandEntries.length}+</p>
                <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">已收录命令</p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  覆盖文件管理、网络诊断、进程监控、系统信息等基础场景。
                </p>
              </div>
              <div className="glass-panel h-full p-6">
                <p className="text-3xl font-semibold text-[var(--text-primary)]">3 大</p>
                <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">主流系统</p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  搜索时可快速区分 macOS、Windows 与 Linux，避免用错命令。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="featured" className="space-y-8 py-8">
          <div className="max-w-2xl space-y-4">
            <span className="tag-chip" style={{ borderColor: "var(--accent-primary)", background: "var(--accent-soft)", color: "var(--text-primary)" }}>
              精选命令
            </span>
            <h2 className="text-3xl font-semibold text-[var(--text-primary)] md:text-4xl">先把最高频的命令做成真正可用的入口</h2>
            <p className="text-sm leading-7 text-[var(--text-muted)] md:text-base">
              第一版优先收录大家最常搜、最容易混淆、最适合对比系统差异的命令。你不需要知道完整语法，只要先找到正确命令，再进入详情页看示例即可。
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredCommands.map((command) => (
              <CommandCard key={command.id} command={command} />
            ))}
          </div>
        </section>

        <section id="categories" className="space-y-8 py-12">
          <div className="max-w-2xl space-y-4">
            <span className="tag-chip" style={{ borderColor: "var(--accent-primary)", background: "var(--accent-soft)", color: "var(--text-primary)" }}>
              分类入口
            </span>
            <h2 className="text-3xl font-semibold text-[var(--text-primary)] md:text-4xl">按场景而不是按记忆去找命令</h2>
            <p className="text-sm leading-7 text-[var(--text-muted)] md:text-base">
              很多人记不住命令名，但知道自己在做什么。第一版直接用“文件管理”“网络诊断”“进程监控”等分类切入，降低搜索门槛。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category, index) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryJump(category)}
                className="glass-panel group p-6 text-left transition hover:-translate-y-1"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="rounded-2xl border p-3 text-[var(--text-primary)]"
                    style={{ borderColor: "var(--accent-primary)", background: "var(--accent-soft)" }}
                  >
                    <Binary className="h-5 w-5" />
                  </span>
                  <span className="text-xs uppercase tracking-[0.3em] text-[var(--text-subtle)]">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-[var(--text-primary)]">{category}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                  进入该分类查看代表性命令、基础语法和适用系统，优先帮助初学者快速建立命令心智图。
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-8 py-4">
          <div className="max-w-2xl space-y-4">
            <span className="tag-chip" style={{ borderColor: "var(--accent-primary)", background: "var(--accent-soft)", color: "var(--text-primary)" }}>
              社区最新
            </span>
            <h2 className="text-3xl font-semibold text-[var(--text-primary)] md:text-4xl">登录后可以补充更多常用命令</h2>
            <p className="text-sm leading-7 text-[var(--text-muted)] md:text-base">
              社区帖子会补充更多实际场景下的命令经验，例如排障顺序、权限要求和替代方案，帮助命令库不只停留在词条层面。
            </p>
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            {communityPreview.length > 0 ? (
              communityPreview.map((post) => (
                <Link
                  key={post.id}
                  to="/community"
                  className="glass-panel block p-6 transition hover:-translate-y-1"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="tag-chip">{post.command_name}</span>
                    <span className="tag-chip">{post.operating_system}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[var(--text-primary)]">{post.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">进入社区查看完整内容，或登录后发布自己的命令经验。</p>
                </Link>
              ))
            ) : (
              <div className="glass-panel p-6 xl:col-span-3">
                <p className="text-sm text-[var(--text-muted)]">社区暂时还没有帖子，登录后可以成为第一位补充更多常用命令的人。</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
