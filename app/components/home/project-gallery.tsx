"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, Sparkles } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
} from "@/app/data/services-data";
import { useProjects } from "@/app/hooks/use-platform";
import { ArchitecturalReveal } from "@/app/components/motion/architectural-reveal";
import { Tabs, TabsList, TabsTrigger } from "@/app/components/ui/tabs";

export function ProjectGallerySection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const { data: fetchedProjects } = useProjects(activeCategory);

  const filteredProjects =
    fetchedProjects ??
    (activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory));

  return (
    <section
      id="portfolio"
      className="border-b border-border bg-blueprint-grid py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <ArchitecturalReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange">
              Our Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Project Portfolio
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Filter by category to see our aluminum windows, automatic and manual
            doors, complete building projects, and electrical &amp; solar work.
          </p>
        </ArchitecturalReveal>

        {/* Category Filter Tabs */}
        <div className="mt-10">
          <Tabs
            value={activeCategory}
            onValueChange={(val) =>
              setActiveCategory(val as "All" | ProjectCategory)
            }
          >
            <TabsList>
              {PORTFOLIO_CATEGORIES.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Filterable Project Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col border border-border bg-surface-elevated transition-colors hover:border-navy"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-surface">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 bg-charcoal/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                    {project.category}
                  </div>
                  <div className="absolute right-3 top-3 bg-surface-elevated/90 px-2 py-1 font-mono text-[10px] font-semibold text-foreground">
                    {project.year}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 text-orange" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {project.scope}
                    </p>
                  </div>

                  <div className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-xs font-medium text-navy">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange" />
                    <span>{project.specs}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
