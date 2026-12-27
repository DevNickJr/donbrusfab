"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { useServices } from "@/app/hooks/use-platform";
import { adminService } from "@/app/services/admin.service";
import type { ServiceItem } from "@/app/data/services-data";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input, Textarea } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";

export default function AdminServicesPage() {
  const qc = useQueryClient();
  const { data: services = [] } = useServices();

  const [priority, setPriority] = useState("05");
  const [tier, setTier] = useState<ServiceItem["tier"]>("Core Specialty");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [specsText, setSpecsText] = useState("");
  const [iconName, setIconName] = useState<ServiceItem["iconName"]>("layers");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      await adminService.createService({
        priority,
        tier,
        title,
        subtitle,
        description,
        specs: specsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        iconName,
      });
      setTitle("");
      setSubtitle("");
      setDescription("");
      setSpecsText("");
      setFeedback("Service saved to MongoDB.");
      qc.invalidateQueries({ queryKey: ["services"] });
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Failed to save service."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await adminService.deleteService(id);
      qc.invalidateQueries({ queryKey: ["services"] });
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } catch (err) {
      setFeedback(
        err instanceof Error
          ? err.message
          : "Only MongoDB-stored services can be deleted."
      );
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <Badge variant="orange">Capabilities</Badge>
        <h1 className="mt-2 font-display text-4xl font-bold">
          Services &amp; Technical Specs
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage the fabrication, door automation, building management, and
          electrical/solar services displayed on the homepage.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="space-y-4 border border-border bg-surface-elevated p-6 lg:col-span-5"
        >
          <h2 className="font-display text-xl font-bold">Add Service</h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Input
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                placeholder="01"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Icon</Label>
              <select
                value={iconName}
                onChange={(e) =>
                  setIconName(e.target.value as ServiceItem["iconName"])
                }
                className="flex h-11 w-full border border-border bg-surface-elevated px-3 text-sm"
              >
                <option value="layers">Aluminum / Layers</option>
                <option value="door">Doors</option>
                <option value="building">Building Management</option>
                <option value="zap">Electrical / Solar</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tier</Label>
            <select
              value={tier}
              onChange={(e) => setTier(e.target.value as ServiceItem["tier"])}
              className="flex h-11 w-full border border-border bg-surface-elevated px-3 text-sm"
            >
              <option value="Primary Focus">Primary Focus</option>
              <option value="Core Specialty">Core Specialty</option>
              <option value="Turnkey Management">Turnkey Management</option>
              <option value="Engineering Add-On">Engineering Add-On</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label>Service Title *</Label>
            <Input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Custom Glass Balustrades"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Subtitle *</Label>
            <Input
              required
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Tempered Glass & Stainless Handrails"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Description *</Label>
            <Textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the engineering scope..."
            />
          </div>

          <div className="space-y-1.5">
            <Label>Specs (one per line)</Label>
            <Textarea
              value={specsText}
              onChange={(e) => setSpecsText(e.target.value)}
              placeholder={"12mm Tempered Glass\nBrushed Aluminum Base"}
            />
          </div>

          {feedback && (
            <p className="text-xs font-medium text-navy">{feedback}</p>
          )}

          <Button
            type="submit"
            variant="orange"
            className="w-full"
            disabled={submitting}
          >
            <Plus className="h-4 w-4" />
            {submitting ? "Saving..." : "Save Service"}
          </Button>
        </form>

        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-xl font-bold">
            Active Services ({services.length})
          </h2>
          <div className="space-y-3">
            {services.map((s) => (
              <div
                key={s.id}
                className="flex items-start justify-between gap-4 border border-border bg-surface-elevated p-5"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-orange">
                    {s.priority} · {s.tier}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold">
                    {s.title}
                  </h3>
                  <p className="text-xs font-medium text-navy">{s.subtitle}</p>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {s.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(s.id)}
                  className="p-1.5 text-muted-foreground hover:text-red-600"
                  aria-label={`Delete ${s.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
