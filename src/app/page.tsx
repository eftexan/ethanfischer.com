import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[calc(100vh-73px)] items-center overflow-hidden">
        {/* Grid background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 py-24">
          <p className="mb-4 font-mono text-sm tracking-widest text-accent uppercase">
            Data Analytics &amp; Business Intelligence
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
            Ethan Fischer
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-muted">
            Turning raw data into actionable insights. Experienced in Python,
            SQL, machine learning, and building analytics solutions that drive
            real business impact.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex h-12 items-center rounded-lg bg-accent px-6 text-sm font-medium text-background transition-colors hover:bg-accent-dim"
            >
              View Projects
            </Link>
            <Link
              href="/about"
              className="inline-flex h-12 items-center rounded-lg border border-border px-6 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              About Me
            </Link>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-16 sm:grid-cols-4">
          {[
            { value: "4+", label: "Years Experience" },
            { value: "3.6", label: "GPA" },
            { value: "120%", label: "Cost Reduction" },
            { value: "1ms", label: "Response Time" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-accent">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
