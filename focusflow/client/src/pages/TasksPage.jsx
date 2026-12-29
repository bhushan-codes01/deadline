import { useMemo, useState } from "react";
import { Check, Plus } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { buildSampleTasks } from "../data/sampleTasks";

export default function TasksPage() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("list");
  const tasks = useMemo(() => buildSampleTasks().filter((task) => task.title.toLowerCase().includes(query.toLowerCase()) || task.category.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <Button><Plus size={18} /> New task</Button>
      </div>
      <Card className="mt-6 p-4">
        <div className="flex flex-wrap gap-3">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks" aria-label="Search tasks" className="min-h-11 min-w-64 flex-1 rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-3" />
          <div className="flex rounded-md border border-[var(--color-border)] p-1">
            {["list", "board"].map((item) => <button key={item} onClick={() => setView(item)} className={`rounded px-3 py-2 text-sm capitalize ${view === item ? "bg-[var(--color-accent)] text-[var(--color-accent-text)]" : ""}`}>{item}</button>)}
          </div>
        </div>
      </Card>
      <div className={`mt-6 ${view === "board" ? "grid gap-4 md:grid-cols-3" : "space-y-3"}`}>
        {tasks.map((task) => (
          <Card key={task.id} className="p-4">
            <div className="flex items-start gap-3">
              <button aria-label={`Complete ${task.title}`} className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[var(--color-border)]">{task.status === "Completed" && <Check size={14} />}</button>
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold">{task.title}</h2>
                <p className="mt-1 text-sm text-[var(--color-muted)]">{task.category} · {task.priority} · {task.estimatedMinutes}m</p>
              </div>
            </div>
          </Card>
        ))}
        {tasks.length === 0 && <p className="py-12 text-center text-[var(--color-muted)]">No tasks match your search.</p>}
      </div>
    </div>
  );
}
