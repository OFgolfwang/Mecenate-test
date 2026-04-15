import React from 'react';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StoreProvider } from '@/stores';
import { QUERY_CONFIG } from '@/constants';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: QUERY_CONFIG.retryCount,
      retryDelay: (attemptIndex) =>
        Math.min(
          QUERY_CONFIG.retryBaseDelayMs * 2 ** attemptIndex,
          QUERY_CONFIG.retryMaxDelayMs,
        ),
      gcTime: QUERY_CONFIG.gcTimeMs,
    },
    mutations: {
      retry: 0,
    },
  },
});

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
          </Stack>
        </QueryClientProvider>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
