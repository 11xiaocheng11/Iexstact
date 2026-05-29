import { LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";

type AuthMode = "login" | "register";

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, signIn, signUp } = useAuthStore();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setErrorMessage(null);

    if (mode === "login") {
      const { error } = await signIn(email, password);
      if (error) {
        setErrorMessage(error);
        return;
      }

      const redirectTo = (location.state as { from?: string } | null)?.from ?? "/commands";
      navigate(redirectTo);
      return;
    }

    const { error } = await signUp(email, password);
    if (error) {
      setErrorMessage(error);
      return;
    }

    setMessage("注册成功。如果你的项目开启了邮箱确认，请先完成邮箱验证再登录。");
    setMode("login");
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[32px] border border-[color:var(--border-strong)] bg-[var(--panel-bg)] p-8 shadow-[var(--shadow-soft)]">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--accent-primary)]">身份验证</p>
          <h1 className="mt-4 text-4xl font-semibold">登录后开启社区和最近搜索</h1>
          <p className="mt-4 text-sm leading-8 text-[var(--text-muted)]">
            账号能力接入 `Supabase Auth`。登录后你可以发布更多常用命令帖子、同步最近搜索记录，并在不同设备之间保留自己的使用轨迹。
          </p>

          <div className="mt-8 space-y-4">
            {[
              "邮箱注册与登录",
              "最近搜索自动同步",
              "社区帖子发布能力",
              "主题和导航体验升级",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm text-[var(--text-primary)]"
              >
                {item}
              </div>
            ))}
          </div>

          <Link to="/" className="mt-8 inline-flex text-sm text-[var(--accent-primary)] transition hover:opacity-80">
            返回首页
          </Link>
        </section>

        <section className="rounded-[32px] border border-[color:var(--border-strong)] bg-[var(--panel-bg)] p-8 shadow-[var(--shadow-soft)]">
          <div className="inline-flex rounded-full border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={[
                "rounded-full px-5 py-2 text-sm transition",
                mode === "login"
                  ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              登录
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={[
                "rounded-full px-5 py-2 text-sm transition",
                mode === "register"
                  ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              注册
            </button>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block space-y-3">
              <span className="text-sm font-medium">邮箱</span>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3">
                <Mail className="h-4 w-4 text-[var(--accent-primary)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-subtle)]"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </label>

            <label className="block space-y-3">
              <span className="text-sm font-medium">密码</span>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3">
                <LockKeyhole className="h-4 w-4 text-[var(--accent-primary)]" />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-subtle)]"
                  placeholder="至少 6 位密码"
                  required
                  minLength={6}
                />
              </div>
            </label>

            {message && (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-200">
                {message}
              </div>
            )}

            {errorMessage && (
              <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-200">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "处理中..." : mode === "login" ? "登录账号" : "创建账号"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
