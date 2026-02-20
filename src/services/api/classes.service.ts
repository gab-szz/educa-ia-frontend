import { api } from "./axios.config";
import type { Student } from "@/types/student.types";
import type { Class } from "@/types/class.types";

export const classesService = {
  getClasses: async (): Promise<Class[]> => {
    const { data } = await api.get<Class[]>("/api/classes");
    return data;
  },

  getStudents: async (classId: string): Promise<Student[]> => {
    const { data } = await api.get<Student[]>(
      `/api/classes/${classId}/students`,
    );
    return data;
  },
};
