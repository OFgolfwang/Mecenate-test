export const API_ENDPOINTS = {
  posts: {
    feed: '/posts',
    byId: (postId: string) => `/posts/${postId}`,
    like: (postId: string) => `/posts/${postId}/like`,
    comments: (postId: string) => `/posts/${postId}/comments`,
  },
} as const;
