"use client";

import { Cpu, HardHat, ShieldCheck, Zap } from "lucide-react";
import { ADVANTAGES } from "@/app/data/services-data";
import { BRAND_CONFIG } from "@/app/config/brand";
import { ArchitecturalReveal } from "@/app/components/motion/architectural-reveal";

const ICONS = [Zap, HardHat, ShieldCheck, Cpu];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-charcoal py-20 text-white lg:py-28"
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <ArchitecturalReveal className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange">
              Why Work With Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Why Hire a Fabricator Who Is Also a Qualified Electrical Engineer?
            </h2>
          </ArchitecturalReveal>
          <ArchitecturalReveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-aluminum">
              {BRAND_CONFIG.leadership.summary} Having one person who understands
              metalwork, wiring, solar power, and site management saves you from
              delays and costly mistakes.
            </p>
          </ArchitecturalReveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {ADVANTAGES.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <ArchitecturalReveal key={item.id} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between border border-white/12 bg-graphite/70 p-8 backdrop-blur-sm transition-colors hover:border-orange/60">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-orange">
                        {item.code}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center border border-white/15 bg-navy text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-aluminum">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-aluminum">
                      Our Promise
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white">
                      {item.metric}
                    </span>
                  </div>
                </div>
              </ArchitecturalReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
