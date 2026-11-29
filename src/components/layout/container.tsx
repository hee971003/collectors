import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const CONTAINER_SIZE_CLASS = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  full: "max-w-none",
} as const;

export type ContainerSize = keyof typeof CONTAINER_SIZE_CLASS;

type ContainerProps = {
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
};

// 가로 폭과 좌우 여백을 한곳에서 정한다. 헤더, 푸터, 페이지가 같은 기준을 쓴다.
export function Container({ size = "lg", className, children }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6", CONTAINER_SIZE_CLASS[size], className)}>
      {children}
    </div>
  );
}
