import Card from "../components/ui/Card";
import ThemeToggle from "../components/ui/ThemeToggle";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Settings</h1>
      <Card className="mt-6 p-5">
        <div className="flex items-center justify-between gap-4">
          <div><h2 className="font-semibold">Appearance</h2><p className="text-sm text-[var(--color-muted)]">Choose a theme or follow your system setting.</p></div>
          <ThemeToggle />
        </div>
      </Card>
      <Card className="mt-4 p-5">
        <h2 className="font-semibold">Time zone</h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">Detected as {Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
      </Card>
    </div>
  );
}
