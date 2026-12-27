"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Upload } from "lucide-react";
import { useProjects } from "@/app/hooks/use-platform";
import { adminService } from "@/app/services/admin.service";
import { uploadProjectMedia } from "@/app/lib/firebase";
import type { ProjectCategory } from "@/app/data/services-data";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";

const CATEGORIES: ProjectCategory[] = [
  "Windows",
  "Automatic/Manual Doors",
  "Full Building Projects",
  "Electrical/Solar",
];

export default function AdminProjectsPage() {
  const qc = useQueryClient();
  const { data: projects = [] } = useProjects("All");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("Windows");
  const [location, setLocation] = useState("");
  const [year, setYear] = useState("2026");
  const [scope, setScope] = useState("");
  const [specs, setSpecs] = useState("");
  const [image, setImage] = useState("");
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleUpload = async (file: File) => {
    try {
      setFeedback(null);
      setUploadPct(0);
      const url = await uploadProjectMedia(file, "projects", (pct) =>
        setUploadPct(pct)
      );
      setImage(url);
      setUploadPct(null);
    } catch (err) {
      setUploadPct(null);
      setFeedback(
        err instanceof Error ? err.message : "Firebase upload failed."
      );
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      await adminService.createProject({
        title,
        category,
        location,
        year,
        scope,
        specs,
        image: image || "/images/curtain-wall-windows.jpg",
      });
      setTitle("");
      setLocation("");
      setScope("");
      setSpecs("");
      setImage("");
      setFeedback("Project published to MongoDB.");
      qc.invalidateQueries({ queryKey: ["projects"] });
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Failed to save project."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await adminService.deleteProject(id);
      qc.invalidateQueries({ queryKey: ["projects"] });
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } catch (err) {
      setFeedback(
        err instanceof Error
          ? err.message
          : "Only MongoDB-stored projects can be deleted."
      );
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <Badge variant="orange">Firebase Storage + MongoDB</Badge>
        <h1 className="mt-2 font-display text-4xl font-bold">
          Portfolio Projects
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload project photographs to Firebase Storage and publish completed
          installations to the filterable portfolio.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="space-y-4 border border-border bg-surface-elevated p-6 lg:col-span-5"
        >
          <h2 className="font-display text-xl font-bold">Add Project</h2>

          <div className="space-y-1.5">
            <Label>Project Title *</Label>
            <Input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Banana Island Curtain Wall"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Category *</Label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ProjectCategory)}
              className="flex h-11 w-full border border-border bg-surface-elevated px-3 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Location *</Label>
              <Input
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Yenagoa, Bayelsa"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Year</Label>
              <Input
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Project Scope *</Label>
            <Input
              required
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              placeholder="e.g. Full casement & sliding glazing"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Technical Specs *</Label>
            <Input
              required
              value={specs}
              onChange={(e) => setSpecs(e.target.value)}
              placeholder="e.g. 1.8mm Charcoal Profile · Double Glazed"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Project Photo (Firebase Upload or URL)</Label>
            <Input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="/images/curtain-wall-windows.jpg"
            />
            <label className="mt-2 inline-flex cursor-pointer items-center gap-2 border border-dashed border-border px-3 py-2 text-xs font-medium text-foreground hover:border-navy">
              <Upload className="h-3.5 w-3.5 text-orange" />
              <span>
                {uploadPct !== null
                  ? `Uploading ${uploadPct}%...`
                  : "Upload Image to Firebase"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleUpload(file);
                }}
              />
            </label>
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
            {submitting ? "Publishing..." : "Publish Project"}
          </Button>
        </form>

        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-xl font-bold">
            Active Portfolio ({projects.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <div
                key={p.id}
                className="border border-border bg-surface-elevated p-4"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-orange">
                      {p.category}
                    </span>
                    <h3 className="font-display text-base font-bold">
                      {p.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {p.location} · {p.year}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    className="p-1.5 text-muted-foreground hover:text-red-600"
                    aria-label={`Delete ${p.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
