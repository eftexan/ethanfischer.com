"use client";

import { useActionState } from "react";
import { sendContactEmail } from "./action";

function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    async (_prev: { success?: boolean; error?: string } | null, formData: FormData) => {
      return sendContactEmail(formData);
    },
    null
  );

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
          placeholder="What would you like to discuss?"
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex h-12 items-center rounded-lg bg-accent px-8 text-sm font-medium text-background transition-colors hover:bg-accent-dim disabled:opacity-50"
      >
        {isPending ? "Sending..." : "Send Message"}
      </button>

      {state?.success && (
        <p className="text-sm text-green-400">Message sent successfully! I&apos;ll get back to you soon.</p>
      )}
      {state?.error && (
        <p className="text-sm text-red-400">{state.error}</p>
      )}
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-2 font-mono text-sm tracking-widest text-accent uppercase">Contact</p>
      <h1 className="mb-10 text-4xl font-bold tracking-tight">Get in Touch</h1>

      <div className="grid gap-12 lg:grid-cols-2">
        <ContactForm />

        <div className="flex flex-col justify-center space-y-6">
          <div className="rounded-lg border border-border bg-surface p-6">
            <h3 className="mb-2 text-sm font-semibold tracking-widest text-accent uppercase">GitHub</h3>
            <a
              href="https://github.com/eftexan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground transition-colors hover:text-accent"
            >
              github.com/eftexan
            </a>
          </div>
          <div className="rounded-lg border border-border bg-surface p-6">
            <h3 className="mb-2 text-sm font-semibold tracking-widest text-accent uppercase">Location</h3>
            <p className="text-muted">Austin, TX area</p>
          </div>
        </div>
      </div>
    </div>
  );
}
