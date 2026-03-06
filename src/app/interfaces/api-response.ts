export interface ApiResponse<T> {
  value:     T;
  isSuccess: boolean;
  isFailure: boolean;
  error:     Error;
}

export interface Error {
  code:        string;
  description: string;
  type:        number;
}

