"use client";

import { environmentManager, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/common/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // SSR 직후 바로 재요청하지 않도록 기본 신선도 시간을 둔다.
        staleTime: 60 * 1000,
        // 백엔드가 꺼져 있을 때 빨리 샘플 데이터로 넘어가도록 재시도는 한 번만 한다.
        retry: 1,
      },
    },
  });
}

// 브라우저에서는 클라이언트를 한 번만 만들고, 서버에서는 요청마다 새로 만든다(SSR 데이터 누수 방지).
let browserQueryClient: QueryClient | undefined;

function getQueryClient(): QueryClient {
  if (environmentManager.isServer()) {
    return makeQueryClient();
  }
  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }
  return browserQueryClient;
}

// 전역 Provider 묶음: 테마, 서버 상태 캐시, 툴팁, 토스트.
export function Providers({ children }: { children: ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {children}
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
