import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

const skills = [
  { category: "Languages", items: ["Python", "SQL", "R", "AI API"] },
  { category: "Analytics", items: ["Pandas", "Statistical Modeling", "Machine Learning", "Data Visualization"] },
  { category: "Databases", items: ["SQL Querying", "ETL Processes", "Database Optimization"] },
  { category: "Tools", items: ["Salesforce", "Power BI", "Tableau", "Microsoft Office", "Google Suite"] },
];

const experience = [
  {
    company: "RiskScout",
    role: "Data Analytics Intern",
    period: "2020 \u2013 2025",
    bullets: [
      "Developed Python-based transaction monitoring models, reducing processing time from 6\u201310 seconds to 1\u201310ms",
      "Designed UI dashboards for BSA agents, improving operational efficiency by 25%",
      "Managed client accounts with Salesforce CRM, aligning analytics insights with customer relationship management",
    ],
  },
  {
    company: "Saddle Rock Armory",
    role: "Operations & Logistics",
    period: "Winter 2023",
    bullets: [
      "Optimized and uploaded product data (images, descriptions, SKUs) to improve customer experience and inventory management",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-2 font-mono text-sm tracking-widest text-accent uppercase">About</p>
      <h1 className="mb-10 text-4xl font-bold tracking-tight">Background &amp; Skills</h1>

      {/* Education */}
      <section className="mb-16">
        <h2 className="mb-4 text-xl font-semibold text-foreground">Education</h2>
        <div className="rounded-lg border border-border bg-surface p-6">
          <p className="text-lg font-medium">Texas State University &mdash; McCoy Business School</p>
          <p className="mt-1 text-muted">B.S. Computer Information Systems | Business Analytics Concentration</p>
          <p className="mt-1 text-muted">GPA: 3.6 | Expected Graduation: Spring 2026</p>
          <p className="mt-2 text-sm text-accent">
            Dean&apos;s List: Fall 2022, Spring 2022, Spring 2023, Fall 2023, Spring 2025
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="mb-16">
        <h2 className="mb-4 text-xl font-semibold text-foreground">Technical Skills</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category} className="rounded-lg border border-border bg-surface p-6">
              <h3 className="mb-3 text-sm font-semibold tracking-widest text-accent uppercase">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-surface-light px-3 py-1 text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Experience</h2>
        <div className="space-y-6">
          {experience.map((job) => (
            <div key={job.company} className="rounded-lg border border-border bg-surface p-6">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-lg font-medium">{job.company}</p>
                  <p className="text-sm text-muted">{job.role}</p>
                </div>
                <p className="font-mono text-sm text-accent">{job.period}</p>
              </div>
              <ul className="space-y-2">
                {job.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
