import { buildSampleTasks } from "../../data/sampleTasks";

function formatDay(date, pattern) {
  if (pattern === "EEE") return date.toLocaleDateString("en-US", { weekday: "short" });
  return date.toLocaleDateString("en-US", { day: "numeric" });
}

function isSameDay(left, right) {
  return left.getFullYear() === right.getFullYear()
    && left.getMonth() === right.getMonth()
    && left.getDate() === right.getDate();
}

export default function WeekHorizon({ selectedDay, onSelectDay }) {
  const tasks = buildSampleTasks();
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    return date;
  });

  return (
    <section className="overflow-hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="border-b border-[var(--color-border)] px-5 py-4">
        <h2 className="text-lg font-semibold">Week horizon</h2>
        <p className="text-sm text-[var(--color-muted)]">The next seven days, at a glance</p>
      </div>
      <div className="grid grid-cols-1 gap-px bg-[var(--color-border)] sm:grid-cols-7">
        {days.map((day) => {
          const dayTasks = tasks.filter((task) => isSameDay(new Date(task.dueDate), day));
          const active = selectedDay && isSameDay(day, selectedDay);
          return (
            <button
              type="button"
              key={day.toISOString()}
              onClick={() => onSelectDay(day)}
              className={`min-h-28 bg-[var(--color-surface)] p-3 text-left transition-colors ${
                active ? "ring-2 ring-inset ring-[var(--color-accent)]" : "hover:bg-[var(--color-background)]"
              }`}
            >
              <div className="text-xs font-semibold uppercase text-[var(--color-muted)]">{formatDay(day, "EEE")}</div>
              <div className="mt-1 text-xl font-bold tabular-nums">{formatDay(day, "d")}</div>
              <div className="mt-3 space-y-1">
                {dayTasks.map((task) => (
                  <div
                    key={task.id}
                    className="truncate rounded px-1.5 py-1 text-xs font-medium"
                    style={{
                      background: task.priority === "High" ? "color-mix(in srgb, var(--color-high) 18%, transparent)" : task.priority === "Medium" ? "color-mix(in srgb, var(--color-medium) 18%, transparent)" : "color-mix(in srgb, var(--color-low) 18%, transparent)"
                    }}
                  >
                    {task.title}
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
