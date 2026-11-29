import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";

// "내 영역" 앱 셸. 로그인 보호는 M0 이후 proxy.ts에서 추가한다(PRD 4.2).
export default function MyLayout({ children }: { children: ReactNode }) {
  return <AppShell area="my">{children}</AppShell>;
}
