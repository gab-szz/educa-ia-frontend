import { api } from "./axios.config";
import type { DailyEntry, SaveDailyEntryPayload } from "@/types/daily.types";

export const dailyService = {
  getDaily: async (date: string, classId?: string): Promise<DailyEntry> => {
    const params = classId ? { classId } : {};
    const { data } = await api.get<DailyEntry>(`/api/daily/${date}`, {
      params,
    });
    return data;
  },

  saveDaily: async (
    date: string,
    payload: SaveDailyEntryPayload,
  ): Promise<void> => {
    await api.post(`/api/daily/${date}/save`, payload);
  },
};
