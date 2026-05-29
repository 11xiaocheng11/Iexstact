import { ChevronLeft, ChevronRight, History, Home, LogIn, LogOut, Moon, PlusSquare, Sun, TerminalSquare, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useTheme } from "@/hooks/useTheme";
import { useAuthStore } from "@/store/useAuthStore";

const navigationItems = [
  { to: "/", label: "首页", icon: Home },
  { to: "/commands", label: "命令库", icon: TerminalSquare },
  { to: "/community", label: "社区帖子", icon: Users },
  { to: "/community/new", label: "发布帖子", icon: PlusSquare },
];

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const { theme, toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const { user, signOut } = useAuthStore();

  const userLabel = useMemo(() => {
    if (!user?.email) {
      return "访客模式";
    }

    return user.email;
  }, [user]);

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">
      <div className="flex min-h-screen">
        <aside
          className={[
            "sticky top-0 hidden h-screen shrink-0 border-r border-[color:var(--border-strong)] bg-[var(--sidebar-bg)] px-4 py-5 transition-all duration-300 lg:flex lg:flex-col",
            collapsed ? "w-[96px]" : "w-[280px]",
          ].join(" ")}
        >
          <div className="flex items-center justify-between gap-3">
            {!collapsed && (
              <div>
                <p className="text-xs uppercase tracking-[0.34em] text-[var(--accent-primary)]">Command Atlas</p>
                <h1 className="mt-2 text-2xl font-semibold">命令库</h1>
              </div>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] text-[var(--text-primary)] transition hover:border-[color:var(--accent-primary)] hover:text-[var(--accent-primary)]"
              aria-label={collapsed ? "展开侧边栏" : "收起侧边栏"}
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          <div className="mt-8 space-y-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition",
                    isActive
                      ? "border-[color:var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                      : "border-transparent text-[var(--text-muted)] hover:border-[color:var(--border-muted)] hover:bg-[var(--panel-soft)] hover:text-[var(--text-primary)]",
                    collapsed ? "justify-center px-0" : "",
                  ].join(" ")
                }
                title={item.label}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-[color:var(--border-muted)] bg-[var(--panel-bg)] p-4">
            <div className={collapsed ? "flex flex-col items-center gap-3" : "space-y-3"}>
              <button
                type="button"
                onClick={toggleTheme}
                className={[
                  "flex items-center rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm transition hover:border-[color:var(--accent-primary)] hover:text-[var(--accent-primary)]",
                  collapsed ? "justify-center px-0" : "w-full justify-between",
                ].join(" ")}
                title={`切换到${isDark ? "亮色" : "暗色"}主题`}
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {!collapsed && <span>{theme === "dark" ? "切到亮色" : "切到暗色"}</span>}
              </button>

              {!collapsed && (
                <div className="rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-[var(--text-subtle)]">账号状态</p>
                  <p className="mt-3 break-all text-sm font-medium">{userLabel}</p>
                  <p className="mt-2 text-xs leading-6 text-[var(--text-muted)]">
                    {user ? "已登录，可发布帖子并同步最近搜索。" : "登录后可保存最近搜索并发布更多常用命令。"}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-auto space-y-3">
            {user ? (
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  navigate("/");
                }}
                className={[
                  "flex items-center rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm transition hover:border-[color:var(--accent-primary)] hover:text-[var(--accent-primary)]",
                  collapsed ? "justify-center px-0" : "w-full justify-between",
                ].join(" ")}
              >
                <LogOut className="h-4 w-4" />
                {!collapsed && <span>退出登录</span>}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate("/auth")}
                className={[
                  "flex items-center rounded-2xl border border-[color:var(--accent-primary)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--text-primary)] transition hover:opacity-90",
                  collapsed ? "justify-center px-0" : "w-full justify-between",
                ].join(" ")}
              >
                <LogIn className="h-4 w-4" />
                {!collapsed && <span>登录 / 注册</span>}
              </button>
            )}

            {!collapsed && user && (
              <button
                type="button"
                onClick={() => navigate("/commands")}
                className="flex w-full items-center justify-between rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)] px-4 py-3 text-sm text-[var(--text-muted)] transition hover:border-[color:var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <div className="flex items-center gap-3">
                  <History className="h-4 w-4" />
                  <span>查看最近搜索</span>
                </div>
              </button>
            )}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="border-b border-[color:var(--border-strong)] bg-[var(--mobile-nav-bg)] px-4 py-4 lg:hidden">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[var(--accent-primary)]">Command Atlas</p>
                <h1 className="mt-1 text-xl font-semibold">命令库</h1>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)]"
                  aria-label="切换主题"
                >
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => navigate(user ? "/community/new" : "/auth")}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--border-muted)] bg-[var(--panel-soft)]"
                  aria-label="快捷操作"
                >
                  <PlusSquare className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
}
