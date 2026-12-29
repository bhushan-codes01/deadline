import { useState } from "react";
import { Send } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function AssistantPage() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState([]);
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Assistant</h1>
      <Card className="mt-6 flex min-h-[520px] flex-col p-5">
        <div className="flex-1 space-y-4">
          <div className="max-w-xl rounded-lg bg-[var(--color-background)] p-4">Hello! I can help you plan your day once task and AI services are connected.</div>
          {sent.map((text, index) => <div key={index} className="ml-auto max-w-xl rounded-lg bg-[var(--color-accent)] p-4 text-[var(--color-accent-text)]">{text}</div>)}
        </div>
        <form className="mt-6 flex gap-3" onSubmit={(event) => { event.preventDefault(); if (message.trim()) { setSent((items) => [...items, message]); setMessage(""); } }}>
          <input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask about your tasks..." aria-label="Message assistant" className="min-h-11 flex-1 rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-3" />
          <Button type="submit" aria-label="Send message"><Send size={18} /></Button>
        </form>
      </Card>
    </div>
  );
}
