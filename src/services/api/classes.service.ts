import { api } from "./axios.config";
import type { Student } from "@/types/student.types";

export const classesService = {
  getStudents: async (classId: string): Promise<Student[]> => {
    const { data } = await api.get<Student[]>(
      `/api/classes/${classId}/students`,
    );
    return data;
  },
};
