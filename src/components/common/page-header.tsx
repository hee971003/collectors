import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

// 페이지 상단 제목 영역. 우측 액션 버튼은 children으로 넣는다.
export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight break-keep sm:text-3xl">{title}</h1>
        {description && (
          <p className="max-w-2xl break-keep text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}
