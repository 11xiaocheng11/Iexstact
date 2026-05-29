import { Clock3, PlusSquare } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/store/useAuthStore";

interface CommunityPostRecord {
  id: string;
  user_id: string;
  title: string;
  command_name: string;
  operating_system: "macos" | "windows" | "linux";
  example_command: string;
  content: string;
  created_at: string;
}

const systemLabels = {
  macos: "macOS",
  windows: "Windows",
  linux: "Linux",
};

export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPostRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("community_posts")
        .select("id, user_id, title, command_name, operating_system, example_command, content, created_at")
        .order("created_at", { ascending: false })
        .limit(20);

      setPosts((data as CommunityPostRecord[] | null) ?? []);
      setLoading(false);
    };

    void fetchPosts();
  }, []);

  return (
    <main className="px-4 py-8 md:px-8 md:py-10">
      <section className="rounded-[32px] border border-[color:var(--border-strong)] bg-[var(--panel-bg)] p-6 shadow-[var(--shadow-soft)] md:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <span className="tag-chip border-[color:var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]">
              社区帖子
            </span>
            <h1 className="text-3xl font-semibold md:text-4xl">让大家把常用命令和踩坑经验补充进命令库</h1>
            <p className="text-sm leading-8 text-[var(--text-muted)] md:text-base">
              这里收集登录用户发布的常用命令帖子。你可以浏览别人分享的命令写法、适用系统和场景说明，也可以自己补充更多常用命令。
            </p>
          </div>

          <Link
            to={user ? "/community/new" : "/auth"}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition hover:opacity-90"
          >
            <PlusSquare className="h-4 w-4" />
            {user ? "发布新帖子" : "登录后发布"}
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-5 xl:grid-cols-2">
        {loading ? (
          <div className="rounded-[28px] border border-[color:var(--border-strong)] bg-[var(--panel-bg)] p-6 text-sm text-[var(--text-muted)]">
            正在加载社区帖子...
          </div>
        ) : posts.length > 0 ? (
          posts.map((post) => (
            <article
              key={post.id}
              className="rounded-[28px] border border-[color:var(--border-strong)] bg-[var(--panel-bg)] p-6 shadow-[var(--shadow-soft)]"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[color:var(--accent-primary)] bg-[var(--accent-soft)] px-3 py-1 text-xs text-[var(--text-primary)]">
                  {systemLabels[post.operating_system]}
                </span>
                <span className="rounded-full border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-3 py-1 text-xs text-[var(--text-muted)]">
                  {post.command_name}
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-semibold">{post.title}</h2>
              <p className="mt-4 text-sm leading-8 text-[var(--text-muted)]">{post.content}</p>

              <div className="mt-5 rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-subtle)]">示例命令</p>
                <pre className="mt-3 overflow-x-auto text-sm text-[var(--accent-primary)]">
                  <code>{post.example_command}</code>
                </pre>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 text-xs text-[var(--text-subtle)]">
                <span>发布者：{post.user_id.slice(0, 8)}</span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-3.5 w-3.5" />
                  {new Date(post.created_at).toLocaleString("zh-CN")}
                </span>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-[28px] border border-[color:var(--border-strong)] bg-[var(--panel-bg)] p-8 text-center shadow-[var(--shadow-soft)] xl:col-span-2">
            <h2 className="text-2xl font-semibold">社区里还没有帖子</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              你可以成为第一个分享命令经验的人，发布常用命令、适用系统和使用说明。
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
