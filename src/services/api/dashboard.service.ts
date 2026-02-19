import { api } from "./axios.config";
import type {
  DashboardStats,
  HealthCheckResponse,
} from "@/types/dashboard.types";

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const { data } = await api.get<DashboardStats>("/api/dashboard/stats");
    return data;
  },

  healthCheck: async (): Promise<HealthCheckResponse> => {
    const { data } = await api.get<HealthCheckResponse>(
      "/api/dashboard/health",
    );
    return data;
  },
};
