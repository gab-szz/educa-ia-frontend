import { api } from "./axios.config";
import type {
  GenerateReportPayload,
  GenerateReportResponse,
  ChatPayload,
  ChatResponse,
} from "@/types/ai.types";

export const aiService = {
  generateReport: async (
    payload: GenerateReportPayload,
  ): Promise<GenerateReportResponse> => {
    const { data } = await api.post<GenerateReportResponse>(
      "/api/ai/generate-report",
      payload,
    );
    return data;
  },

  generateReportFromDaily: async (
    date: string,
    classId?: string,
  ): Promise<GenerateReportResponse> => {
    const params = classId ? { classId } : {};
    const { data } = await api.post<GenerateReportResponse>(
      `/api/ai/generate-report-from-daily/${date}`,
      {},
      { params },
    );
    return data;
  },

  generateReportsRange: async (
    startDate: string,
    endDate: string,
    classId?: string,
  ): Promise<GenerateReportResponse> => {
    const params = { startDate, endDate, ...(classId && { classId }) };
    const { data } = await api.post<GenerateReportResponse>(
      "/api/ai/generate-reports-range",
      {},
      { params },
    );
    return data;
  },

  chat: async (payload: ChatPayload): Promise<ChatResponse> => {
    const { data } = await api.post<ChatResponse>("/api/ai/chat", payload);
    return data;
  },
};
