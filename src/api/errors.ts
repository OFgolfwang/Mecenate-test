import { ApiErrorPayload } from './types';

export class ApiRequestError extends Error {
  readonly statusCode: number;
  readonly errorCode: string;

  constructor(statusCode: number, payload: ApiErrorPayload) {
    super(payload.message);
    this.name = 'ApiRequestError';
    this.statusCode = statusCode;
    this.errorCode = payload.code;
  }
}

export class NetworkError extends Error {
  constructor(cause: unknown) {
    super('Нет соединения с сервером');
    this.name = 'NetworkError';
    this.cause = cause;
  }
}

export function isApiRequestError(error: unknown): error is ApiRequestError {
  return error instanceof ApiRequestError;
}

export function isNetworkError(error: unknown): error is NetworkError {
  return error instanceof NetworkError;
}
