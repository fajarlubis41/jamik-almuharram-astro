
export {};

declare global {
  interface Window {
    commentBox?: (projectId: string) => void;
  }
}
