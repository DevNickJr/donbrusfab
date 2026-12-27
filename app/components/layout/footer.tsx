import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND_CONFIG } from "@/app/config/brand";
import { buildWhatsAppUrl } from "@/app/lib/utils";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I'd like to inquire about an aluminum fabrication or construction project.`
  );

  return (
    <footer className="border-t border-charcoal/20 bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/95 p-1">
                    <img
                      src="/logo-no-bg.png"
                      alt={`${BRAND_CONFIG.name} logo`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold uppercase tracking-[0.14em]">
                      {BRAND_CONFIG.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-aluminum">
                      {BRAND_CONFIG.location.country}
                    </p>
                  </div>
                </div>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-aluminum">
                  {BRAND_CONFIG.tagline}. Delivering architectural aluminum glazing,
                  automated entry systems, turnkey building construction, and
                  certified electrical &amp; solar engineering.
                </p>
              </div>

              {/* Capabilities */}
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-orange">
                  Core Disciplines
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-aluminum">
                  <li>
                    <a href="#services" className="hover:text-white transition-colors">
                      Aluminum Windows &amp; Curtain Walls
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition-colors">
                      Manual &amp; Automatic Sensor Doors
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition-colors">
                      End-to-End Building Management
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition-colors">
                      Electrical Wiring &amp; Solar Systems
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div className="md:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-orange">
                  Project Desk
                </p>
                <ul className="mt-4 space-y-3 text-sm text-aluminum">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                    <span>{BRAND_CONFIG.location.address}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-orange" />
                    <span>{BRAND_CONFIG.contact.phoneDisplay}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-orange" />
                    <a
                      href={`mailto:${BRAND_CONFIG.contact.email}`}
                      className="hover:text-white transition-colors"
                    >
                      {BRAND_CONFIG.contact.email}
                    </a>
                  </li>
                  <li className="pt-1">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-orange hover:border-orange transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Chat on WhatsApp
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-aluminum/80 sm:flex-row sm:items-center">
              <p>
                © 2026 {BRAND_CONFIG.legalName}. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span>{BRAND_CONFIG.location.serviceAreas.join(" · ")}</span>
                <Link
                  href="/admin"
                  className="border border-white/20 px-2.5 py-1 text-white/80 hover:border-orange hover:text-white transition-colors"
                >
                  Admin Portal
                </Link>
              </div>
            </div>
          </div>
        </footer>
        );
}
