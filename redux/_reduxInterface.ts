export interface IGeneralState {
  success: boolean;
  message: string | null;
  status: "idle" | "loading" | "failed";
}
