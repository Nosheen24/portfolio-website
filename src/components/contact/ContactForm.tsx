"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check, Loader2 } from "lucide-react";
import { site } from "@/data/site";

type State = "idle" | "sending" | "sent";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    // No backend wired up. Open the user's mail client with a prefilled draft.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
    setTimeout(() => {
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setState("sent");
      setTimeout(() => setState("idle"), 4000);
    }, 700);
  };

  const field =
    "peer w-full rounded-xl border border-edge bg-white/[0.03] px-4 py-3 text-sm text-cloud placeholder-transparent outline-none transition-colors focus:border-teal focus:bg-white/[0.05]";
  const label =
    "pointer-events-none absolute left-4 top-3 text-sm text-cloud-faint transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-teal peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-panel peer-[:not(:placeholder-shown)]:px-1 peer-focus:bg-panel peer-focus:px-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="relative">
        <input
          id="name"
          required
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={field}
        />
        <label htmlFor="name" className={label}>
          Your name
        </label>
      </div>
      <div className="relative">
        <input
          id="email"
          type="email"
          required
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={field}
        />
        <label htmlFor="email" className={label}>
          Your email
        </label>
      </div>
      <div className="relative">
        <textarea
          id="message"
          required
          rows={5}
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${field} resize-none`}
        />
        <label htmlFor="message" className={label}>
          Your message
        </label>
      </div>

      <motion.button
        type="submit"
        disabled={state !== "idle"}
        whileTap={{ scale: 0.98 }}
        className="btn-primary w-full py-3.5 disabled:opacity-80"
      >
        {state === "idle" && (
          <>
            Send message <Send size={16} />
          </>
        )}
        {state === "sending" && (
          <>
            Opening mail… <Loader2 size={16} className="animate-spin" />
          </>
        )}
        {state === "sent" && (
          <>
            Draft ready <Check size={16} />
          </>
        )}
      </motion.button>
    </form>
  );
}
