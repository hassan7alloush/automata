export enum AppView {
  DASHBOARD = 'DASHBOARD',
  EMAIL_ANALYZER = 'EMAIL_ANALYZER',
  DATA_ARCHITECT = 'DATA_ARCHITECT', // Thinking mode
  IMAGE_STUDIO = 'IMAGE_STUDIO', // Nano Banana
  LOCATION_SCOUT = 'LOCATION_SCOUT' // Google Maps
}

export interface AnalysisResult {
  content: string;
  groundingLinks?: string[];
  mapLinks?: { uri: string; title: string }[];
  generatedImage?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  image?: string;
  isThinking?: boolean;
}
