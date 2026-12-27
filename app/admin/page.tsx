"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAdminOverview } from "@/app/hooks/use-admin";
import { Badge } from "@/app/components/ui/badge";

export default function AdminOverviewPage() {
  const { data: overview, isLoading } = useAdminOverview(true);

  const cards = [
    {
      label: "New Quote Requests",
      value: isLoading ? "..." : String(overview?.stats.newQuoteCount ?? 0),
      href: "/admin/quotes",
    },
    {
      label: "Total Quote Briefs",
      value: isLoading ? "..." : String(overview?.stats.quoteCount ?? 0),
      href: "/admin/quotes",
    },
    {
      label: "Portfolio Projects",
      value: isLoading ? "..." : String(overview?.stats.projectCount ?? 0),
      href: "/admin/projects",
    },
    {
      label: "Published Services",
      value: isLoading ? "..." : String(overview?.stats.serviceCount ?? 0),
      href: "/admin/services",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <Badge variant="orange">Overview</Badge>
        <h1 className="mt-2 font-display text-4xl font-bold">
          Engineering &amp; Fabrication Operations
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Monitor incoming quote &amp; measurement requests, manage portfolio
          installations, update services, and configure business details.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group border border-border bg-surface-elevated p-6 transition-colors hover:border-navy"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {card.label}
            </p>
            <p className="mt-2 font-display text-3xl font-bold">
              {card.value}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-navy group-hover:text-orange">
              Manage <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>

      <div className="border border-border bg-surface-elevated p-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-navy">
            Recent Quote &amp; Measurement Requests
          </p>
          <Link
            href="/admin/quotes"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-orange hover:underline"
          >
            View All
          </Link>
        </div>

        {!overview?.quotes.length ? (
          <p className="pt-4 text-sm text-muted-foreground">
            No quote requests recorded in MongoDB yet. Incoming submissions from
            the website form will appear here.
          </p>
        ) : (
          <ul className="divide-y divide-border text-sm">
            {overview.quotes.slice(0, 5).map((q) => (
              <li
                key={q.id}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    {q.fullName}{" "}
                    <span className="font-normal text-muted-foreground">
                      · {q.location}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground">{q.service}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">{q.status}</Badge>
                  <span className="font-mono text-[11px] text-orange">
                    {q.referenceId}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
