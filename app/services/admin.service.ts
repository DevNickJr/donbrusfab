import { apiClient } from "@/app/lib/api-client";
import type { PortfolioProject, ServiceItem } from "@/app/data/services-data";
import type { QuoteStatus } from "@/app/models/QuoteRequestModel";

export interface AdminQuoteRecord {
  id: string;
  referenceId: string;
  fullName: string;
  phone: string;
  email?: string;
  location: string;
  service: string;
  dimensions?: string;
  notes?: string;
  planFileName?: string;
  planFileUrl?: string;
  status: QuoteStatus;
  createdAt?: string;
}

export interface BrandSettingsPayload {
  name: string;
  shortMark: string;
  legalName: string;
  tagline: string;
  city: string;
  country: string;
  address: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  hours: string;
  leadershipSummary: string;
}

export interface AdminOverviewResponse {
  mongoConnected: boolean;
  mongoConfigured: boolean;
  firebaseConfigured: boolean;
  stats: {
    projectCount: number;
    serviceCount: number;
    quoteCount: number;
    newQuoteCount: number;
  };
  quotes: AdminQuoteRecord[];
}

export const adminService = {
  async checkSession(): Promise<{ authenticated: boolean }> {
    const { data } = await apiClient.get("/admin/auth");
    return data;
  },

  async login(password: string): Promise<{ authenticated: boolean }> {
    const { data } = await apiClient.post("/admin/auth", { password });
    return data;
  },

  async logout(): Promise<{ authenticated: boolean }> {
    const { data } = await apiClient.delete("/admin/auth");
    return data;
  },

  async getOverview(): Promise<AdminOverviewResponse> {
    const { data } = await apiClient.get("/admin/overview");
    return data;
  },

  async createProject(payload: Omit<PortfolioProject, "id">) {
    const { data } = await apiClient.post("/admin/projects", payload);
    return data.project as PortfolioProject;
  },

  async deleteProject(id: string) {
    const { data } = await apiClient.delete(`/admin/projects/${id}`);
    return data;
  },

  async createService(payload: Omit<ServiceItem, "id">) {
    const { data } = await apiClient.post("/admin/services", payload);
    return data.service as ServiceItem;
  },

  async updateService(id: string, payload: Partial<ServiceItem>) {
    const { data } = await apiClient.patch(`/admin/services/${id}`, payload);
    return data.service as ServiceItem;
  },

  async deleteService(id: string) {
    const { data } = await apiClient.delete(`/admin/services/${id}`);
    return data;
  },

  async updateQuoteStatus(id: string, status: QuoteStatus) {
    const { data } = await apiClient.patch(`/admin/quotes/${id}`, { status });
    return data.quote as AdminQuoteRecord;
  },

  async deleteQuote(id: string) {
    const { data } = await apiClient.delete(`/admin/quotes/${id}`);
    return data;
  },

  async updateBrandSettings(payload: BrandSettingsPayload) {
    const { data } = await apiClient.patch("/admin/settings", payload);
    return data.settings as BrandSettingsPayload;
  },
};
