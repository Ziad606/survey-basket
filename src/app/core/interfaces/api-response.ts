export interface ApiResponse<T> {
  value: T;
  isSuccess: boolean;
  isFailure: boolean;
  error: ApiError;
}

export interface ApiError {
  code: string;
  description: string;
  statusCode: number | null;
}
