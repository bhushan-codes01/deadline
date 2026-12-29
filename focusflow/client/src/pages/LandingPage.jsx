import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import WeekHorizon from "../components/dashboard/WeekHorizon";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="brand flex items-center gap-2 text-xl font-bold">
          <Sparkles className="text-[var(--color-accent)]" />
          FocusFlow
        </div>
        <Link to="/dashboard" className="text-sm font-semibold text-[var(--color-accent)]">Open dashboard</Link>
      </nav>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">Plan calmly. Finish clearly.</p>
          <h1 className="mt-4 text-5xl font-bold leading-[1.05] sm:text-6xl">Make the deadline visible.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
            FocusFlow brings tasks, due dates, and a clear daily plan into one quiet workspace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/dashboard"><Button><CheckCircle2 size={18} /> Explore the demo</Button></Link>
            <Link to="/tasks"><Button variant="secondary">View tasks <ArrowRight size={18} /></Button></Link>
          </div>
        </div>
        <WeekHorizon onSelectDay={() => {}} />
      </section>
    </main>
  );
}
