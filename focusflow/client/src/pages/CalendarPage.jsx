import Card from "../components/ui/Card";

export default function CalendarPage() {
  const year = new Date().getFullYear();
  const month = new Date().getMonth();
  const days = new Date(year, month + 1, 0).getDate();
  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Calendar</h1>
      <Card className="mt-6 p-5">
        <h2 className="text-lg font-semibold">{new Date(year, month).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2>
        <div className="mt-5 grid grid-cols-7 gap-px overflow-hidden rounded-md bg-[var(--color-border)]">
          {Array.from({ length: days }, (_, index) => <div key={index} className="min-h-24 bg-[var(--color-surface)] p-2 text-sm">{index + 1}</div>)}
        </div>
      </Card>
    </div>
  );
}
