"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

// 다크 고정 테마(PRD 4.1). <html>의 class="dark"로 globals.css의 dark: 변형이 동작하며,
// forcedTheme으로 저장된 사용자 설정이 있어도 항상 다크로 렌더링한다.
export function ThemeProvider({ children }: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      forcedTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
