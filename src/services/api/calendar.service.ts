import { api } from "./axios.config";
import type { CalendarResponse } from "@/types/calendar.types";

export const calendarService = {
  getCalendar: async (
    month: string,
    classId?: string,
  ): Promise<CalendarResponse> => {
    const params = classId ? { classId } : {};
    const { data } = await api.get<CalendarResponse>(`/api/calendar/${month}`, {
      params,
    });
    return data;
  },
};
