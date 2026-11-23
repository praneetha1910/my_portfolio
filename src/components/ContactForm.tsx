import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { z } from "zod";

const SERVICE_ID = "service_01cz3ta";
const TEMPLATE_ID = "template_rcnlodx";
const PUBLIC_KEY = "V30LT7IsXjQgUTFoO";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please enter a message").max(2000),
});

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Invalid input"); setStatus("error"); return; }
    setStatus("sending"); setError("");
    const d = parsed.data;
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        name: d.name, from_name: d.name, email: d.email, from_email: d.email, reply_to: d.email,
        message: d.message, title: `Portfolio message from ${d.name}`, time: new Date().toLocaleString(),
      }, { publicKey: PUBLIC_KEY });
      setStatus("sent"); setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error"); setError("Message could not be sent. Please try again or email me directly.");
    }
  }

  const input = "w-full rounded-xl border border-foreground/20 bg-card px-4 py-3 text-left outline-none focus:border-foreground";
  return (
    <form onSubmit={onSubmit} className="mx-auto mt-10 grid max-w-xl gap-3 rounded-2xl border bg-card/70 p-6 text-left shadow-soft">
      <div className="grid gap-3 md:grid-cols-2">
        <input aria-label="Your name" placeholder="Your name" className={input} value={form.name} maxLength={100} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input aria-label="Your email" type="email" placeholder="Your email" className={input} value={form.email} maxLength={255} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <textarea aria-label="Message" placeholder="Your message" rows={5} className={input} value={form.message} maxLength={2000} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      <button type="submit" disabled={status === "sending"} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-60">
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      {status === "sent" && <p className="text-sm text-accent">Thanks! Your message has been sent.</p>}
      {status === "error" && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
