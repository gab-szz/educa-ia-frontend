import { api } from "./axios.config";
import type {
  PdfReferenceResponse,
  ListPdfReferencesResponse,
  SavePdfAsReferencePayload,
  PdfAnalysisResponse,
} from "@/types/pdf.types";

export const pdfService = {
  savePdfAsReference: async (
    payload: SavePdfAsReferencePayload,
  ): Promise<PdfReferenceResponse> => {
    const formData = new FormData();
    formData.append("pdf", payload.pdf);
    formData.append("description", payload.description);
    formData.append("documentType", payload.documentType);
    if (payload.grade) {
      formData.append("grade", payload.grade);
    }

    // Debug: log dos dados que serão enviados
    console.log("FormData preparado:", {
      pdf: payload.pdf.name,
      description: payload.description,
      documentType: payload.documentType,
      grade: payload.grade,
    });

    const { data } = await api.post<PdfReferenceResponse>(
      "/api/ai/set-reference-pdf",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return data;
  },

  listReferencePdfs: async (): Promise<ListPdfReferencesResponse> => {
    const { data } = await api.get<ListPdfReferencesResponse>(
      "/api/ai/reference-pdfs",
    );
    return data;
  },

  deleteReferencePdf: async (id: string): Promise<void> => {
    await api.delete(`/api/ai/reference-pdf/${id}`);
  },

  analyzePdf: async (
    file: File,
    question: string,
  ): Promise<PdfAnalysisResponse> => {
    const formData = new FormData();
    formData.append("pdf", file);

    const { data } = await api.post<PdfAnalysisResponse>(
      "/api/ai/analyze-pdf",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        params: { question },
      },
    );
    return data;
  },
};
