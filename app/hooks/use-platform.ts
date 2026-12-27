import { useQuery } from "@tanstack/react-query";
import type { ProjectCategory } from "@/app/data/services-data";
import { platformService } from "@/app/services/platform.service";

export function useProjects(category: "All" | ProjectCategory = "All") {
  return useQuery({
    queryKey: ["projects", category],
    queryFn: () => platformService.getProjects(category),
  });
}

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: platformService.getServices,
  });
}

export function useBrandSettings() {
  return useQuery({
    queryKey: ["brand-settings"],
    queryFn: platformService.getSettings,
  });
}
