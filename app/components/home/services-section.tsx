"use client";

import {
  ArrowUpRight,
  Building2,
  Check,
  DoorOpen,
  Layers,
  Zap,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/app/data/services-data";
import { useServices } from "@/app/hooks/use-platform";
import { ArchitecturalReveal } from "@/app/components/motion/architectural-reveal";
import { cn } from "@/app/lib/utils";

const ICON_MAP: Record<ServiceItem["iconName"], typeof Layers> = {
  layers: Layers,
  door: DoorOpen,
  building: Building2,
  zap: Zap,
};

export function ServicesSection() {
  const { data: fetchedServices } = useServices();
  const activeServices = fetchedServices ?? SERVICES;
  const coreServices = activeServices.slice(0, 2);
  const integratedServices = activeServices.slice(2);

  return (
    <section
      id="services"
      className="border-b border-border bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <ArchitecturalReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange">
              What We Do
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Aluminum Work, Doors &amp; Full House Builds
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Focused on neat, durable aluminum windows and doors, backed by
            start-to-finish building management and qualified electrical &amp;
            solar work.
          </p>
        </ArchitecturalReveal>

        {/* Tier 1: Core Aluminum & Door Fabrication */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-2 w-2 bg-orange" />
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-navy">
              Main Focus — Aluminum Windows &amp; Doors
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {coreServices.map((service, idx) => {
              const Icon = ICON_MAP[service.iconName];
              return (
                <ArchitecturalReveal key={service.id} delay={idx * 0.08}>
                  <article className="group relative flex h-full flex-col justify-between border border-border bg-surface-elevated p-8 transition-all duration-300 hover:border-navy hover:shadow-lg">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center bg-navy text-white">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange">
                              {service.priority} · {service.tier}
                            </span>
                            <h3 className="font-display text-2xl font-bold text-foreground">
                              {service.title}
                            </h3>
                          </div>
                        </div>
                        <a
                          href="#quote"
                          aria-label={`Request quote for ${service.title}`}
                          className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>

                      <p className="mt-3 text-sm font-medium text-navy">
                        {service.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                    </div>

                    <ul className="mt-7 grid gap-2.5 border-t border-border pt-6 sm:grid-cols-2">
                      {service.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 text-xs font-medium text-foreground"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </ArchitecturalReveal>
              );
            })}
          </div>
        </div>

        {/* Tier 2: Building Management & Electrical/Solar Engineering */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-2 w-2 bg-navy" />
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Full Building Management &amp; Electrical / Solar
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {integratedServices.map((service, idx) => {
              const Icon = ICON_MAP[service.iconName];
              return (
                <ArchitecturalReveal key={service.id} delay={idx * 0.08}>
                  <article
                    className={cn(
                      "group flex h-full flex-col justify-between border border-border bg-surface p-8 transition-all duration-300 hover:border-charcoal hover:bg-surface-elevated"
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center bg-charcoal text-white">
                            <Icon className="h-5 w-5 text-aluminum" />
                          </div>
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                              {service.priority} · {service.tier}
                            </span>
                            <h3 className="font-display text-2xl font-bold text-foreground">
                              {service.title}
                            </h3>
                          </div>
                        </div>
                        <a
                          href="#quote"
                          aria-label={`Request quote for ${service.title}`}
                          className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>

                      <p className="mt-3 text-sm font-medium text-charcoal">
                        {service.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                    </div>

                    <ul className="mt-7 grid gap-2.5 border-t border-border pt-6 sm:grid-cols-2">
                      {service.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 text-xs font-medium text-foreground"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </ArchitecturalReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
