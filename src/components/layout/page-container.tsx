import type { ReactNode } from "react";
import { Container, type ContainerSize } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type PageContainerProps = {
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
};

// 페이지 본문의 공통 틀. <main>은 레이아웃(PublicShell, SidebarInset)이 제공하므로 여기서는 div를 쓴다.
export function PageContainer({ size = "lg", className, children }: PageContainerProps) {
  return (
    <Container size={size} className={cn("flex-1 space-y-8 py-10", className)}>
      {children}
    </Container>
  );
}
