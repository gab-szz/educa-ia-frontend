export type DocumentType =
  | "BNCC"
  | "Currículo da Cidade: Educação Infantil"
  | "outros";

export interface PdfReferenceResponse {
  id: string;
  fileName: string;
  description: string;
  documentType: DocumentType;
  grade: string;
  isActive: boolean;
  createdAt: string;
}

export interface ListPdfReferencesResponse {
  documents: PdfReferenceResponse[];
  totalContextLength: number;
}

export interface SavePdfAsReferencePayload {
  pdf: File;
  description: string;
  documentType: DocumentType;
  grade?: string;
}

export interface PdfAnalysisResponse {
  analysis: string;
  fileName: string;
  extractedLength: number;
}
