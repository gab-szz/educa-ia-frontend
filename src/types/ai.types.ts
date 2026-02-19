import { AttendanceStatus } from "./daily.types";

export interface GenerateReportPayload {
  date: string;
  planningText: string;
  selectedBncc: string[];
  attendance: Array<{
    name: string;
    status: AttendanceStatus;
  }>;
}

export interface GenerateReportResponse {
  generatedText: string;
}

export interface ChatPayload {
  message: string;
}

export interface ChatResponse {
  response: string;
}
