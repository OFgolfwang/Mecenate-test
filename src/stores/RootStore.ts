import { AuthStore } from './AuthStore';
import { FeedUIStore } from './FeedUIStore';

export class RootStore {
  readonly auth: AuthStore;
  readonly feedUI: FeedUIStore;

  constructor() {
    this.auth = new AuthStore();
    this.feedUI = new FeedUIStore();
  }
}

let rootStoreInstance: RootStore | null = null;

export function getRootStore(): RootStore {
  if (rootStoreInstance === null) {
    rootStoreInstance = new RootStore();
  }
  return rootStoreInstance;
}
