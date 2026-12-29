import { useState } from "react";
import { Plus } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import WeekHorizon from "../components/dashboard/WeekHorizon";
import { buildSampleTasks } from "../data/sampleTasks";

export default function DashboardPage() {
  const [selectedDay, setSelectedDay] = useState(null);
  const tasks = buildSampleTasks();
  const completed = tasks.filter((task) => task.status === "Completed").length;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-[var(--color-muted)]">Tuesday, your focused day</p>
          <h1 className="text-3xl font-bold">Today</h1>
        </div>
        <Button><Plus size={18} /> New task</Button>
      </div>
      <WeekHorizon selectedDay={selectedDay} onSelectDay={setSelectedDay} />
      <div className="mt-6 grid grid-cols-2 divide-x divide-[var(--color-border)] overflow-hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] sm:grid-cols-5">
        {[["Total", tasks.length], ["Completed", completed], ["Pending", 3], ["In progress", 1], ["Overdue", 0]].map(([label, value]) => (
          <div key={label} className="px-4 py-5">
            <div className="text-2xl font-bold tabular-nums">{value}</div>
            <div className="mt-1 text-xs text-[var(--color-muted)]">{label}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <Card className="p-5">
          <h2 className="text-lg font-semibold">Today’s focus</h2>
          <div className="mt-4 space-y-3">
            {tasks.slice(0, 3).map((task) => (
              <div key={task.id} className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3 last:border-0">
                <div><div className="font-medium">{task.title}</div><div className="text-sm text-[var(--color-muted)]">{task.category} · {task.priority}</div></div>
                <span className="text-sm tabular-nums">{task.estimatedMinutes}m</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="text-lg font-semibold">Upcoming</h2>
          <p className="mt-3 text-sm text-[var(--color-muted)]">No deadlines are overdue. Your next task is due today.</p>
        </Card>
      </div>
    </div>
  );
}
