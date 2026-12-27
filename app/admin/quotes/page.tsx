"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ExternalLink, MessageCircle, Trash2 } from "lucide-react";
import { useAdminOverview } from "@/app/hooks/use-admin";
import { adminService } from "@/app/services/admin.service";
import type { QuoteStatus } from "@/app/models/QuoteRequestModel";
import { buildWhatsAppUrl } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";

const QUOTE_STATUSES: QuoteStatus[] = [
  "New",
  "Reviewed",
  "Site Visit Scheduled",
  "Quoted",
  "Completed",
];

export default function AdminQuotesPage() {
  const qc = useQueryClient();
  const { data: overview, isLoading } = useAdminOverview(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const handleStatusChange = async (id: string, status: QuoteStatus) => {
    setBusyId(id);
    try {
      await adminService.updateQuoteStatus(id, status);
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      await adminService.deleteQuote(id);
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <Badge variant="orange">Client Pipeline</Badge>
        <h1 className="mt-2 font-display text-4xl font-bold">
          Quote &amp; Measurement Requests
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review client briefs, inspect uploaded architectural plans, schedule
          on-site measurements, and update project status.
        </p>
      </div>

      {isLoading ? (
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Loading quote requests...
        </p>
      ) : !overview?.quotes.length ? (
        <div className="border border-border bg-surface-elevated p-8 text-sm text-muted-foreground">
          No quote requests found yet. Ensure{" "}
          <code className="text-foreground">MONGODB_URI</code> is set to persist
          client submissions.
        </div>
      ) : (
        <div className="space-y-4">
          {overview.quotes.map((quote) => {
            const waReply = buildWhatsAppUrl(
              `Hello ${quote.fullName}, regarding your ${quote.service} request (${quote.referenceId}) in ${quote.location}: `
            );

            return (
              <div
                key={quote.id}
                className="border border-border bg-surface-elevated p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-orange">
                        {quote.referenceId}
                      </span>
                      <Badge
                        variant={quote.status === "New" ? "orange" : "outline"}
                      >
                        {quote.status}
                      </Badge>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                      {quote.fullName} — {quote.location}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {quote.phone}
                      {quote.email ? ` · ${quote.email}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={quote.status}
                      disabled={busyId === quote.id}
                      onChange={(e) =>
                        handleStatusChange(
                          quote.id,
                          e.target.value as QuoteStatus
                        )
                      }
                      className="h-9 border border-border bg-background px-3 text-xs font-semibold"
                    >
                      {QUOTE_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={waReply}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-orange" />
                        WhatsApp
                      </a>
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={busyId === quote.id}
                      onClick={() => handleDelete(quote.id)}
                      aria-label="Delete quote request"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Service Requested
                    </p>
                    <p className="mt-1 font-medium text-foreground">
                      {quote.service}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Rough Dimensions / Scope
                    </p>
                    <p className="mt-1 text-foreground">
                      {quote.dimensions || "Not specified"}
                    </p>
                  </div>
                </div>

                {quote.notes && (
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Notes:</strong>{" "}
                    {quote.notes}
                  </p>
                )}

                {(quote.planFileName || quote.planFileUrl) && (
                  <div className="mt-4 flex items-center gap-3 border-t border-border pt-3 text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-navy">
                      Attached Drawing:
                    </span>
                    {quote.planFileUrl ? (
                      <a
                        href={quote.planFileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-orange hover:underline"
                      >
                        {quote.planFileName || "View Uploaded Plan"}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-muted-foreground">
                        {quote.planFileName} (Firebase Storage unset)
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
