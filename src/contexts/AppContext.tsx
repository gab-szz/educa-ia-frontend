/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Class } from "@/types/class.types";

interface AppContextType {
  selectedClass: Class | null;
  setSelectedClass: (classData: Class | null) => void;
  currentDate: string;
  setCurrentDate: (date: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [selectedClass, setSelectedClass] = useState<Class | null>({
    id: "4002bd8c-5625-42bc-bcf8-4604aa62c5a6",
    name: "Infantil II - B",
    period: "MANHÃ",
    year: "2026",
  });

  const [currentDate, setCurrentDate] = useState<string>(
    new Date().toISOString().split("T")[0],
  );

  return (
    <AppContext.Provider
      value={{
        selectedClass,
        setSelectedClass,
        currentDate,
        setCurrentDate,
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
