import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-2 font-mono text-sm tracking-widest text-accent uppercase">Contact</p>
      <h1 className="mb-10 text-4xl font-bold tracking-tight">Get in Touch</h1>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Form */}
        <form className="space-y-6">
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
            className="inline-flex h-12 items-center rounded-lg bg-accent px-8 text-sm font-medium text-background transition-colors hover:bg-accent-dim"
          >
            Send Message
          </button>
          <p className="text-xs text-muted">
            This form is not yet connected to a backend. For now, reach out via GitHub.
          </p>
        </form>

        {/* Links */}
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
