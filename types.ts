export interface UserInput {
  topic: string;
  audience: string;
  keyPoint: string;
}

export interface ParsedSection {
  title: string;
  content: string;
  icon?: string;
}

export enum AppState {
  IDLE,
  LOADING,
  SUCCESS,
  ERROR,
}
