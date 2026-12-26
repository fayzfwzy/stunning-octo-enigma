export type FigureType = 'geometry' | 'graph' | 'table' | 'none';

export interface FigureBoundingBox {
  /** Normalized 0..1000 top coordinate */
  ymin: number;
  /** Normalized 0..1000 left coordinate */
  xmin: number;
  /** Normalized 0..1000 bottom coordinate */
  ymax: number;
  /** Normalized 0..1000 right coordinate */
  xmax: number;
}

export interface ExtractedQuestion {
  id: string;
  pageNumber: number;
  questionNumber: string;
  questionText: string;
  hasFigure: boolean;
  figureType: FigureType;
  figureBox?: FigureBoundingBox;
  /** Cropped PNG/JPEG data URL (data:image/png;base64,...) */
  figureDataUrl?: string;
  choices: string[];
  correctChoiceIndex: number;
  detailedExplanation: string;
  points: number;
  verifiedByUser?: boolean;
}

export interface QuizSettings {
  title: string;
  headerAuthorText: string;
  requireStudentName: boolean;
  studentNamePrompt: string;
  defaultPoints: number;
  placeFigureBelowQuestion: boolean;
  shuffleQuestions: boolean;
  showCorrectAnswersImmediately: boolean;
}

export interface PageRenderData {
  pageNumber: number;
  imageDataUrl: string;
  width: number;
  height: number;
  extractedText: string;
}

export interface PageAnalysisStatus {
  pageNumber: number;
  status: 'pending' | 'processing' | 'done' | 'error';
  attempts: number;
  errorMessage?: string;
  questionCount: number;
}
