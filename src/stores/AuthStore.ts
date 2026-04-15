import { makeAutoObservable } from 'mobx';
import Constants from 'expo-constants';
import { ENV_KEYS } from '@/constants';
import { createApiClient } from '@/api/apiClient';
import { createPostsEndpoints, type PostsEndpoints } from '@/api/endpoints/postsEndpoints';

function resolveInitialUserId(): string {
  return Constants.expoConfig?.extra?.[ENV_KEYS.authUserId] ?? '';
}

export class AuthStore {
  userId: string = resolveInitialUserId();

  constructor() {
    makeAutoObservable(this);
  }

  get isAuthenticated(): boolean {
    return this.userId.trim().length > 0;
  }

  // MobX caches this computed until userId changes, then recreates the client.
  // This ensures API calls always use the current userId without manual wiring.
  get postsEndpoints(): PostsEndpoints {
    const apiClient = createApiClient({ userId: this.userId });
    return createPostsEndpoints(apiClient);
  }

  setUserId(newUserId: string): void {
    this.userId = newUserId;
  }
}
