/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Class } from "@/types/class.types";
import { classesService } from "@/services";

interface AppContextType {
  selectedClass: Class | null;
  setSelectedClass: (classData: Class | null) => void;
  currentDate: string;
  setCurrentDate: (date: string) => void;
  classes: Class[];
  loadingClasses: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [classes, setClasses] = useState<Class[]>([]);
  const [loadingClasses, setLoadingClasses] = useState(true);

  const [currentDate, setCurrentDate] = useState<string>(
    new Date().toISOString().split("T")[0],
  );

  useEffect(() => {
    const loadClasses = async () => {
      try {
        setLoadingClasses(true);
        const classesData = await classesService.getClasses();
        setClasses(classesData);

        // Seleciona a primeira turma automaticamente
        if (classesData.length > 0) {
          setSelectedClass(classesData[0]);
        }
      } catch (error) {
        console.error("Erro ao carregar turmas:", error);
      } finally {
        setLoadingClasses(false);
      }
    };

    loadClasses();
  }, []);

  return (
    <AppContext.Provider
      value={{
        selectedClass,
        setSelectedClass,
        currentDate,
        setCurrentDate,
        classes,
        loadingClasses,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp deve ser usado dentro de AppProvider");
  }
  return context;
};
