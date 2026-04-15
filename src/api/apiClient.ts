import Constants from 'expo-constants';
import { ENV_KEYS } from '@/constants';
import { ApiErrorResponse } from './types';
import { ApiRequestError, NetworkError } from './errors';

const HTTP_AUTH_SCHEME = 'Bearer';
const FALLBACK_API_BASE_URL = 'https://k8s.mectest.ru/test-app';

const apiBaseUrl: string =
  Constants.expoConfig?.extra?.[ENV_KEYS.apiBaseUrl] ?? FALLBACK_API_BASE_URL;

function buildAuthHeader(userId: string): Record<string, string> {
  return { Authorization: `${HTTP_AUTH_SCHEME} ${userId}` };
}

function buildQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const definedEntries = Object.entries(params).filter(
    ([, value]) => value !== undefined && value !== '',
  );
  if (definedEntries.length === 0) return '';
  const searchParams = new URLSearchParams(
    definedEntries.map(([key, value]) => [key, String(value)]),
  );
  return `?${searchParams.toString()}`;
}

async function parseResponseOrThrow<TData>(response: Response): Promise<TData> {
  const json: unknown = await response.json();

  if (!response.ok) {
    const errorResponse = json as ApiErrorResponse;
    throw new ApiRequestError(response.status, errorResponse.error);
  }

  return json as TData;
}

export interface ApiClientConfig {
  userId: string;
}

export function createApiClient(config: ApiClientConfig) {
  async function get<TData>(
    path: string,
    queryParams: Record<string, string | number | boolean | undefined> = {},
  ): Promise<TData> {
    const queryString = buildQueryString(queryParams);
    const url = `${apiBaseUrl}${path}${queryString}`;

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...buildAuthHeader(config.userId),
        },
      });
    } catch (networkFailure) {
      throw new NetworkError(networkFailure);
    }

    return parseResponseOrThrow<TData>(response);
  }

  async function post<TData, TBody = undefined>(
    path: string,
    body?: TBody,
  ): Promise<TData> {
    const url = `${apiBaseUrl}${path}`;

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...buildAuthHeader(config.userId),
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (networkFailure) {
      throw new NetworkError(networkFailure);
    }

    return parseResponseOrThrow<TData>(response);
  }

  return { get, post };
}

export type ApiClient = ReturnType<typeof createApiClient>;
