import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/store/useAuthStore";

type SupportedSystem = "macos" | "windows" | "linux";

export default function NewPostPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [title, setTitle] = useState("");
  const [commandName, setCommandName] = useState("");
  const [operatingSystem, setOperatingSystem] = useState<SupportedSystem>("linux");
  const [exampleCommand, setExampleCommand] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      navigate("/auth");
      return;
    }

    setSubmitting(true);
    setMessage(null);
    setErrorMessage(null);

    const { error } = await supabase.from("community_posts").insert({
      user_id: user.id,
      title,
      command_name: commandName,
      operating_system: operatingSystem,
      example_command: exampleCommand,
      content,
    });

    setSubmitting(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setMessage("帖子发布成功，已进入社区列表。");
    setTimeout(() => navigate("/community"), 900);
  };

  return (
    <main className="px-4 py-8 md:px-8 md:py-10">
      <section className="rounded-[32px] border border-[color:var(--border-strong)] bg-[var(--panel-bg)] p-6 shadow-[var(--shadow-soft)] md:p-8">
        <div className="max-w-3xl space-y-4">
          <span className="tag-chip border-[color:var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]">
            发布帖子
          </span>
          <h1 className="text-3xl font-semibold md:text-4xl">补充更多常用命令，帮助后来的人少踩坑</h1>
          <p className="text-sm leading-8 text-[var(--text-muted)] md:text-base">
            发帖建议尽量写清楚命令名、适用系统、示例命令和使用场景，这样别人才能快速判断这条内容是否适合自己当前的问题。
          </p>
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-6 rounded-[32px] border border-[color:var(--border-strong)] bg-[var(--panel-bg)] p-6 shadow-[var(--shadow-soft)] md:p-8 lg:grid-cols-2"
      >
        <label className="space-y-3 lg:col-span-2">
          <span className="text-sm font-medium">帖子标题</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="例如：Windows 下排查 DNS 问题的几个高频命令"
            className="w-full rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm outline-none"
            required
          />
        </label>

        <label className="space-y-3">
          <span className="text-sm font-medium">命令名</span>
          <input
            value={commandName}
            onChange={(event) => setCommandName(event.target.value)}
            placeholder="例如：ipconfig"
            className="w-full rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm outline-none"
            required
          />
        </label>

        <label className="space-y-3">
          <span className="text-sm font-medium">适用系统</span>
          <select
            value={operatingSystem}
            onChange={(event) => setOperatingSystem(event.target.value as SupportedSystem)}
            className="w-full rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm outline-none"
          >
            <option value="macos">macOS</option>
            <option value="windows">Windows</option>
            <option value="linux">Linux</option>
          </select>
        </label>

        <label className="space-y-3 lg:col-span-2">
          <span className="text-sm font-medium">示例命令</span>
          <input
            value={exampleCommand}
            onChange={(event) => setExampleCommand(event.target.value)}
            placeholder="例如：ipconfig /flushdns"
            className="w-full rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm outline-none"
            required
          />
        </label>

        <label className="space-y-3 lg:col-span-2">
          <span className="text-sm font-medium">正文说明</span>
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="写清楚这条命令适合什么场景、执行后会发生什么、有哪些注意事项。"
            className="min-h-[220px] w-full rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm outline-none"
            required
          />
        </label>

        {message && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-200 lg:col-span-2">
            {message}
          </div>
        )}
        {errorMessage && (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-200 lg:col-span-2">
            {errorMessage}
          </div>
        )}

        <div className="lg:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-2xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "发布中..." : "发布帖子"}
          </button>
        </div>
      </form>
    </main>
  );
}
