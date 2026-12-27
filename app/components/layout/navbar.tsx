"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { BRAND_CONFIG } from "@/app/config/brand";
import { buildWhatsAppUrl } from "@/app/lib/utils";
import { Button } from "@/app/components/ui/button";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Request Quote", href: "#quote" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I would like to discuss an aluminum fabrication or building project.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-surface-elevated/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/logo-no-bg.png"
                alt={`${BRAND_CONFIG.name} logo`}
                className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="hidden sm:flex flex-col border-l border-border pl-3">
                <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
                  {BRAND_CONFIG.name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Aluminum · Build · Electrical
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-navy"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-3 md:flex">
              <Button variant="outline" size="sm" asChild>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-3.5 w-3.5 text-orange" />
                  WhatsApp
                </a>
              </Button>
              <Button variant="orange" size="sm" asChild>
                <a href="#quote">Request a Quote</a>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="border-t border-border bg-surface-elevated px-6 py-5 md:hidden">
              <nav className="flex flex-col gap-4">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground py-1"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-5 flex flex-col gap-3">
                <Button variant="orange" className="w-full" asChild>
                  <a href="#quote" onClick={() => setMobileOpen(false)}>
                    Request a Quote
                  </a>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4 text-orange" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          )}
        </header>
        );
}
