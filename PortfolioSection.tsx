import { useState } from "react";
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from "@/data/site-data";

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>("all");

  const visibleProjects =
    activeFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Darbų pavyzdžiai</h2>
            <p className="mt-3 text-base text-muted-foreground">
              Realūs projektai ir kruopštus atlikimas — nuo dekoratyvinių sienų ir atskirų kambarių
              iki remonto iki rakto.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Darbų pavyzdžių filtras">
            {PORTFOLIO_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-foreground hover:bg-secondary"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                {project.video ? (
                  <video
                    src={project.video}
                    poster={project.poster}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${project.title} — vaizdo įrašas`}
                    className="h-full w-full object-cover"
                  >
                    Jūsų naršyklė nepalaiko vaizdo įrašo atkūrimo.
                  </video>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted-foreground">
                  <span className="text-primary">{project.categoryLabel}</span>
                  {project.area && project.duration && (
                    <>
                      <span>•</span>
                      <span>{project.area}</span>
                      <span>•</span>
                      <span>{project.duration}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-2 text-xl font-bold text-foreground">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <strong className="font-semibold text-foreground">Užduotis:</strong> {project.task}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <strong className="font-semibold text-foreground">Atlikta:</strong>{" "}
                  {project.done}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}