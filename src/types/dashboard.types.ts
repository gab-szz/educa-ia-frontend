export interface DashboardStats {
  totalReportsThisMonth: number;
  averageAttendanceRate: number;
  bnccObjectivesCovered: number;
  totalStudents: number;
}

export interface HealthCheckResponse {
  status: string;
  message: string;
  timestamp: string;
}
