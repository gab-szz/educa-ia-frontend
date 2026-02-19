import { DailyEntryStatus } from "./daily.types";

export interface CalendarDay {
  date: string;
  status: DailyEntryStatus;
}

export interface CalendarResponse {
  month: string;
  days: CalendarDay[];
}
