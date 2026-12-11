export interface UploadFile {
  id: string | number
  name: string
  url?: string
}

export type UploadRequest<T extends UploadFile = UploadFile> = (file: File, context: { signal: AbortSignal }) => Promise<T>
export type UploadRejectReason = "accept" | "limit"
