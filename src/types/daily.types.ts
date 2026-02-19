export enum DailyEntryStatus {
  VAZIO = "VAZIO",
  RASCUNHO = "RASCUNHO",
  CONCLUÍDO = "CONCLUÍDO",
}

export enum AttendanceStatus {
  PRESENTE = "PRESENTE",
  AUSENTE = "AUSENTE",
}

export interface DailyAttendance {
  studentId: string;
  name: string;
  status: AttendanceStatus;
}

export interface DailyEntry {
  date: string;
  classId: string;
  planningText: string;
  reportText?: string;
  status: DailyEntryStatus;
  curriculumTags: string[];
  attendance: DailyAttendance[];
}

export interface SaveDailyEntryPayload {
  classId: string;
  planningText?: string;
  reportText?: string;
  status?: DailyEntryStatus;
  curriculumTags?: string[];
  attendance?: Array<{
    studentId: string;
    status: AttendanceStatus;
  }>;
}
