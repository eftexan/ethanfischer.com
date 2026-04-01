import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
};

const projects = [
  {
    title: "Financial Crime Transaction Monitoring",
    description:
      "Anomaly detection system using rolling averages, standard deviations, seasonal decomposition, and pattern discovery for suspicious activity monitoring in financial transactions.",
    tags: ["Python", "Statistical Modeling", "Anomaly Detection", "FinTech"],
    link: "https://github.com/eftexan/Portfolio",
  },
  {
    title: "AI Disc Golf Marketplace",
    description:
      "Quality control system that feeds disc golf images into the ChatGPT API for automated assessment and classification of disc conditions.",
    tags: ["Python", "ChatGPT API", "Computer Vision", "Automation"],
    link: "https://github.com/eftexan/Portfolio",
  },
  {
    title: "BSA Agent Dashboard",
    description:
      "UI dashboards designed for Bank Secrecy Act agents to monitor accounts and flag suspicious activity, improving operational efficiency by 25%.",
    tags: ["Dashboard Design", "Data Visualization", "Compliance"],
  },
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-2 font-mono text-sm tracking-widest text-accent uppercase">Work</p>
      <h1 className="mb-10 text-4xl font-bold tracking-tight">Projects</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/40"
          >
            <h2 className="mb-3 text-lg font-semibold transition-colors group-hover:text-accent">
              {project.title}
            </h2>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
            <div className="mb-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface-light px-2.5 py-0.5 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-accent transition-colors hover:text-accent-dim"
              >
                View on GitHub
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
