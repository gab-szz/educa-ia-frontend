export interface PdfReferenceResponse {
  id: string;
  fileName: string;
  description: string;
  documentType: string;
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
  documentType: string;
  grade?: string;
}

export interface PdfAnalysisResponse {
  analysis: string;
  fileName: string;
  extractedLength: number;
}
