"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Compass,
  MessageCircle,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { BRAND_CONFIG } from "@/app/config/brand";
import { buildWhatsAppUrl } from "@/app/lib/utils";
import { Button } from "@/app/components/ui/button";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const card3dRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const plaqueRef = useRef<HTMLDivElement>(null);
  const accentLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      if (card3dRef.current && imgRef.current) {
        gsap.set(card3dRef.current, { transformPerspective: 1200 });

        tl.fromTo(
          card3dRef.current,
          { y: 28, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.0, ease: "power4.out" },
          0
        ).fromTo(
          imgRef.current,
          { scale: 1.1 },
          { scale: 1.02, duration: 1.2, ease: "power3.out" },
          0
        );
      }

      if (accentLineRef.current) {
        tl.fromTo(
          accentLineRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.8, ease: "power3.inOut" },
          0.15
        );
      }

      tl.fromTo(
        ".hero-stagger",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.09,
          clearProps: "transform,opacity",
        },
        0.1
      );

      // Subtle scroll parallax on the architectural image
      if (imgRef.current && containerRef.current) {
        gsap.to(imgRef.current, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Interactive 3D tilt on cursor move
      const heroEl = containerRef.current;
      const card = card3dRef.current;
      const plaque = plaqueRef.current;

      if (heroEl && card) {
        const rotateXTo = gsap.quickTo(card, "rotationX", {
          duration: 0.6,
          ease: "power3.out",
        });
        const rotateYTo = gsap.quickTo(card, "rotationY", {
          duration: 0.6,
          ease: "power3.out",
        });
        const plaqueXTo = plaque
          ? gsap.quickTo(plaque, "x", { duration: 0.6, ease: "power3.out" })
          : null;
        const plaqueYTo = plaque
          ? gsap.quickTo(plaque, "y", { duration: 0.6, ease: "power3.out" })
          : null;

        const handleMouseMove = (e: MouseEvent) => {
          const rect = heroEl.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          rotateYTo(x * 8);
          rotateXTo(-y * 6);
          if (plaqueXTo && plaqueYTo) {
            plaqueXTo(x * 14);
            plaqueYTo(y * 10);
          }
        };

        const handleMouseLeave = () => {
          rotateXTo(0);
          rotateYTo(0);
          if (plaqueXTo && plaqueYTo) {
            plaqueXTo(0);
            plaqueYTo(0);
          }
        };

        heroEl.addEventListener("mousemove", handleMouseMove);
        heroEl.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          heroEl.removeEventListener("mousemove", handleMouseMove);
          heroEl.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I'd like to request a quote for aluminum fabrication or building management.`
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-metallic-sheen text-white"
    >
      {/* Subtle architectural blueprint overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:px-10 lg:py-24">
        {/* Left Column: Architectural Copy & CTAs */}
        <div className="lg:col-span-7">
          <div className="hero-stagger inline-flex items-center gap-2.5 border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 bg-orange" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-aluminum">
              {BRAND_CONFIG.location.city} · {BRAND_CONFIG.location.country}
            </span>
          </div>

          <div
            ref={accentLineRef}
            className="mt-6 h-0.5 w-20 bg-orange"
          />

          <h1 className="hero-stagger mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            Precision Aluminum Fabrication{" "}
            <span className="text-aluminum">&amp; Full-Scale</span> Building
            Management.
          </h1>

          <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-aluminum sm:text-lg">
            From custom casement windows, structural curtain walls, and
            sensor-operated automatic doors to turnkey house construction and
            qualified electrical &amp; solar engineering—engineered under one
            roof.
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <Button variant="orange" size="lg" asChild>
              <a href="#quote">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>

            <Button variant="outlineLight" size="lg" asChild>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 text-orange" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          {/* Trust & Spec Strip */}
          <div className="hero-stagger mt-12 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  Aluminum Systems
                </p>
                <p className="mt-0.5 text-xs text-aluminum">
                  Windows, curtain walls &amp; partitions
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  Full Building Work
                </p>
                <p className="mt-0.5 text-xs text-aluminum">
                  Start-to-finish site management
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  Electrical Engineer
                </p>
                <p className="mt-0.5 text-xs text-aluminum">
                  Smart doors, wiring &amp; solar ready
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Architectural Showcase Card */}
        <div className="lg:col-span-5">
          <div
            ref={card3dRef}
            className="relative border border-white/15 bg-charcoal/80 p-3 shadow-2xl"
          >
            <div className="aspect-[4/5] overflow-hidden bg-graphite">
              <img
                ref={imgRef}
                src="/images/curtain-wall-windows.jpg"
                alt="Precision architectural aluminum curtain wall and window installation"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating Plaque */}
            <div
              ref={plaqueRef}
              className="mt-3 flex items-center justify-between border border-white/15 bg-navy/95 px-4 py-3.5 backdrop-blur-md"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange">
                  Core Specialty
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-white">
                  Aluminum Windows, Doors &amp; Building Work
                </p>
              </div>
              <span className="border border-white/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-aluminum">
                NIGERIA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
