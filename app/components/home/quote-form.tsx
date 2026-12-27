"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  CheckCircle2,
  FileUp,
  MessageCircle,
  Ruler,
  Send,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/app/config/brand";
import { isFirebaseConfigured, uploadProjectMedia } from "@/app/lib/firebase";
import { buildWhatsAppUrl } from "@/app/lib/utils";
import { platformService } from "@/app/services/platform.service";
import { ArchitecturalReveal } from "@/app/components/motion/architectural-reveal";
import { Button } from "@/app/components/ui/button";
import { Input, Textarea } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

interface QuotePayload {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  dimensions: string;
  notes: string;
  planFileName: string | null;
}

const SERVICE_OPTIONS = [
  "Aluminum Fabrication (Windows, Curtain Walls, Partitions)",
  "Doors — Manual & Heavy-Duty Security",
  "Doors — Automatic / Sensor-Operated",
  "End-to-End Building & Project Management",
  "Electrical Wiring & Solar Power Setup",
  "Combined Fabrication + Electrical/Build Package",
];

export function QuoteRequestSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [dimensions, setDimensions] = useState("");
  const [notes, setNotes] = useState("");
  const [planFile, setPlanFile] = useState<File | null>(null);

  const mutation = useMutation({
    mutationFn: async (payload: QuotePayload) => {
      let planFileUrl: string | undefined;
      if (planFile && isFirebaseConfigured()) {
        planFileUrl = await uploadProjectMedia(planFile, "plans");
      }

      const res = await platformService.submitQuote({
        fullName: payload.fullName,
        phone: payload.phone,
        email: payload.email,
        location: payload.location,
        service: payload.service,
        dimensions: payload.dimensions,
        notes: payload.notes,
        planFileName: payload.planFileName ?? undefined,
        planFileUrl,
      });

      return {
        referenceId: res.referenceId,
        submittedAt: new Date().toISOString(),
        payload,
      };
    },
  });

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setPlanFile(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate({
      fullName,
      phone,
      email,
      location,
      service,
      dimensions,
      notes,
      planFileName: planFile?.name ?? null,
    });
  };

  const whatsappBriefUrl = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I'm requesting an estimate.\n` +
      `Name: ${fullName || "Client"}\n` +
      `Location: ${location || "Nigeria"}\n` +
      `Service: ${service}\n` +
      `Dimensions/Scope: ${dimensions || "To be measured on site"}\n` +
      (planFile ? `Plan Attached: ${planFile.name}` : "")
  );

  return (
    <section id="quote" className="bg-surface-elevated py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Brief & Direct Engineering Desk */}
          <ArchitecturalReveal className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange">
              Free Estimate &amp; Site Measurement
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Request a Quote
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Send us your building plan, rough window or door sizes, or full
              building details. We&apos;ll prepare a clear cost estimate or
              schedule a site visit to take exact measurements.
            </p>

            <div className="mt-8 space-y-4 border border-border bg-surface p-6">
              <div className="flex items-start gap-3">
                <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
                    Site Measurement Included
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Rough sizes are enough for an initial quote. We always
                    visit your site to take exact measurements before cutting any
                    materials.
                  </p>
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Prefer instant messaging?
                </p>
                <a
                  href={whatsappBriefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-navy hover:text-orange transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-orange" />
                  Send This Brief via WhatsApp
                </a>
              </div>
            </div>
          </ArchitecturalReveal>

          {/* Right Column: Interactive Form */}
          <ArchitecturalReveal delay={0.1} className="lg:col-span-7">
            <div className="border border-border bg-background p-6 sm:p-10 shadow-sm">
              {mutation.isSuccess ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center bg-navy text-white">
                    <CheckCircle2 className="h-7 w-7 text-orange" />
                  </div>
                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-orange">
                    Request Logged · Ref {mutation.data.referenceId}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-foreground">
                    Quote Brief Received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                    Thank you, {mutation.data.payload.fullName}. Our engineering
                    desk has logged your request for{" "}
                    <span className="font-semibold text-foreground">
                      {mutation.data.payload.service}
                    </span>{" "}
                    in {mutation.data.payload.location}.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <Button variant="orange" asChild>
                      <a
                        href={whatsappBriefUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Fast-Track on WhatsApp
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      type="button"
                      onClick={() => mutation.reset()}
                    >
                      Submit Another Request
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                        Full Name / Firm *
                      </label>
                      <Input
                        required
                        placeholder="e.g. Arc. Tunde Adeyemi"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                        Phone / WhatsApp *
                      </label>
                      <Input
                        required
                        type="tel"
                        placeholder="+234 803 000 0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="client@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                        Project Location *
                      </label>
                      <Input
                        required
                        placeholder="e.g. Kpansia, Yenagoa, Bayelsa"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                      Service Required *
                    </label>
                    <Select value={service} onValueChange={setService}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICE_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                      Rough Dimensions / Quantities
                    </label>
                    <Input
                      placeholder="e.g. 12 casement windows (1500x1200mm), 1 automatic lobby door, or 4-bedroom duplex"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                    />
                  </div>

                  {/* Plan / Sketch Upload */}
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                      Upload Building Plan or Sketch (PDF, PNG, JPG, DWG)
                    </label>
                    <div className="flex items-center justify-between gap-4 border border-dashed border-border bg-surface-elevated px-4 py-3.5">
                      <label className="flex cursor-pointer items-center gap-3 text-xs font-medium text-foreground hover:text-navy">
                        <FileUp className="h-4 w-4 text-orange" />
                        <span>
                          {planFile
                            ? planFile.name
                            : "Choose architectural drawing or photo sketch"}
                        </span>
                        <input
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg,.dwg"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                      {planFile && (
                        <button
                          type="button"
                          onClick={() => setPlanFile(null)}
                          className="text-muted-foreground hover:text-foreground"
                          aria-label="Remove uploaded file"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                      Project Notes &amp; Timeline
                    </label>
                    <Textarea
                      placeholder="Specify preferred aluminum finish (charcoal, silver, bronze), glass tint, security requirements, or target completion date..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="submit"
                      variant="orange"
                      size="lg"
                      disabled={mutation.isPending}
                      className="w-full sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      {mutation.isPending
                        ? "Logging Request..."
                        : "Request Estimate"}
                    </Button>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Response within 24 business hours
                    </p>
                  </div>
                </form>
              )}
            </div>
          </ArchitecturalReveal>
        </div>
      </div>
    </section>
  );
}
