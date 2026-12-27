import { apiClient } from "@/app/lib/api-client";
import type { PortfolioProject, ProjectCategory, ServiceItem } from "@/app/data/services-data";
import type { BrandSettingsPayload } from "@/app/services/admin.service";

export interface QuoteSubmitPayload {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  dimensions: string;
  notes: string;
  planFileName?: string;
  planFileUrl?: string;
}

export const platformService = {
  async getProjects(category: "All" | ProjectCategory = "All") {
    const params = category !== "All" ? { category } : undefined;
    const { data } = await apiClient.get("/projects", { params });
    return data.projects as PortfolioProject[];
  },

  async getServices() {
    const { data } = await apiClient.get("/services");
    return data.services as ServiceItem[];
  },

  async getSettings() {
    const { data } = await apiClient.get("/settings");
    return data.settings as BrandSettingsPayload;
  },

  async submitQuote(payload: QuoteSubmitPayload) {
    const { data } = await apiClient.post("/quotes", payload);
    return data as {
      source: string;
      referenceId: string;
      quote: QuoteSubmitPayload & { id: string; referenceId: string };
    };
  },
};
