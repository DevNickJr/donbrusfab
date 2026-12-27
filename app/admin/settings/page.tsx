"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Save } from "lucide-react";
import { useBrandSettings } from "@/app/hooks/use-platform";
import {
  adminService,
  type BrandSettingsPayload,
} from "@/app/services/admin.service";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input, Textarea } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";

export default function AdminSettingsPage() {
  const qc = useQueryClient();
  const { data: settings } = useBrandSettings();
  const [draft, setDraft] = useState<BrandSettingsPayload | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const form = draft ?? settings ?? null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setFeedback(null);
    try {
      await adminService.updateBrandSettings(form);
      setFeedback("Brand & contact settings updated in MongoDB.");
      qc.invalidateQueries({ queryKey: ["brand-settings"] });
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Failed to save settings."
      );
    } finally {
      setSaving(false);
    }
  };

  if (!form) {
    return (
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Loading brand configuration...
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <Badge variant="orange">Identity &amp; Contact</Badge>
        <h1 className="mt-2 font-display text-4xl font-bold">
          Brand &amp; Business Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Swap out the placeholder business name once registered, and update
          WhatsApp, phone, email, and office address details.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="max-w-3xl space-y-5 border border-border bg-surface-elevated p-6 sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Display Business Name *</Label>
            <Input
              required
              value={form.name}
              onChange={(e) => setDraft({ ...form, name: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Short Mark (2-3 chars)</Label>
            <Input
              required
              value={form.shortMark}
              onChange={(e) => setDraft({ ...form, shortMark: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Full Legal Name *</Label>
          <Input
            required
            value={form.legalName}
            onChange={(e) => setDraft({ ...form, legalName: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Tagline</Label>
          <Input
            value={form.tagline}
            onChange={(e) => setDraft({ ...form, tagline: e.target.value })}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>WhatsApp Number (no + or spaces) *</Label>
            <Input
              required
              value={form.whatsappNumber}
              onChange={(e) =>
                setDraft({ ...form, whatsappNumber: e.target.value })
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label>Phone Display *</Label>
            <Input
              required
              value={form.phoneDisplay}
              onChange={(e) =>
                setDraft({ ...form, phoneDisplay: e.target.value })
              }
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Project Email *</Label>
            <Input
              required
              type="email"
              value={form.email}
              onChange={(e) => setDraft({ ...form, email: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Primary Cities</Label>
            <Input
              value={form.city}
              onChange={(e) => setDraft({ ...form, city: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Workshop / Office Address</Label>
          <Input
            value={form.address}
            onChange={(e) => setDraft({ ...form, address: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Leadership / Engineering Summary</Label>
          <Textarea
            value={form.leadershipSummary}
            onChange={(e) =>
              setDraft({ ...form, leadershipSummary: e.target.value })
            }
          />
        </div>

        {feedback && (
          <p className="text-xs font-medium text-navy">{feedback}</p>
        )}

        <Button type="submit" variant="orange" size="lg" disabled={saving}>
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save Business Settings"}
        </Button>
      </form>
    </div>
  );
}
