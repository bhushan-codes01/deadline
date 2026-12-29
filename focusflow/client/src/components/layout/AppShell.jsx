import { NavLink, Outlet } from "react-router-dom";
import { CalendarDays, CheckSquare, LayoutDashboard, MessageSquareText, Settings, Sparkles } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";

const navigation = [
  { to: "/dashboard", label: "Today", icon: LayoutDashboard },
  { to: "/tasks", label: "Tasks", icon: CheckSquare },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/assistant", label: "Assistant", icon: MessageSquareText },
  { to: "/settings", label: "Settings", icon: Settings }
];

export default function AppShell() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-6 md:flex lg:w-72">
        <div className="brand flex items-center gap-3 px-3 text-xl font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-text)]">
            <Sparkles size={20} />
          </span>
          FocusFlow
        </div>
        <nav className="mt-10 space-y-2" aria-label="Main navigation">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-3 rounded-md px-3 font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--color-accent)] text-[var(--color-accent-text)]"
                    : "text-[var(--color-muted)] hover:bg-[var(--color-background)] hover:text-[var(--color-text)]"
                }`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto px-3">
          <ThemeToggle />
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 md:hidden">
        <div className="brand flex items-center gap-2 font-bold">
          <Sparkles size={20} className="text-[var(--color-accent)]" />
          FocusFlow
        </div>
        <ThemeToggle />
      </header>

      <main className="pb-24 md:ml-64 lg:ml-72 md:pb-8">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid h-20 grid-cols-5 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-2 md:hidden" aria-label="Mobile navigation">
        {navigation.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 text-xs ${
                isActive ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
