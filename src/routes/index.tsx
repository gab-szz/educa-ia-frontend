import React from "react";
import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Dashboard } from "@/pages/Dashboard";
import { DiarioBordo } from "@/pages/DiarioBordo";
import { DocumentosReferencia } from "@/pages/DocumentosReferencia";
import { ChatPedagogico } from "@/pages/ChatPedagogico";
import { RelatorioPercurso } from "@/pages/RelatorioPercurso";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "diario",
        element: <DiarioBordo />,
      },
      {
        path: "documentos",
        element: <DocumentosReferencia />,
      },
      {
        path: "chat",
        element: <ChatPedagogico />,
      },
      {
        path: "carta-intencao",
        element: (
          <div style={{ textAlign: "center", padding: 100, fontSize: 18 }}>
            📄 Carta de Intenção (Em desenvolvimento)
          </div>
        ),
      },
      {
        path: "acompanhamento",
        element: (
          <div style={{ textAlign: "center", padding: 100, fontSize: 18 }}>
            👤 Acompanhamento Individual (Em desenvolvimento)
          </div>
        ),
      },
      {
        path: "relatorio-percurso",
        element: <RelatorioPercurso />,
      },
    ],
  },
]);
