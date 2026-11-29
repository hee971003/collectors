"use client";

import type { Table } from "@tanstack/react-table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type DataPaginationProps<TData> = {
  table: Table<TData>;
};

// TanStack Table의 페이지 상태를 받아 이전/다음 버튼과 범위 표시를 그린다. 테이블과 리스트가 함께 쓴다.
export function DataPagination<TData>({ table }: DataPaginationProps<TData>) {
  const { pageIndex, pageSize } = table.getState().pagination;
  const total = table.getFilteredRowModel().rows.length;
  const pageCount = Math.max(1, table.getPageCount());
  const rangeStart = total === 0 ? 0 : pageIndex * pageSize + 1;
  const rangeEnd = Math.min((pageIndex + 1) * pageSize, total);
  const canPrev = table.getCanPreviousPage();
  const canNext = table.getCanNextPage();

  // 링크 형태라서 기본 이동을 막고, 가능할 때만 페이지를 바꾼다.
  const handlePrev = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (canPrev) table.previousPage();
  };
  const handleNext = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (canNext) table.nextPage();
  };

  return (
    <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>{total === 0 ? "표시할 항목이 없습니다." : `${rangeStart}–${rangeEnd} / 전체 ${total}개`}</p>
      <Pagination className="mx-0 w-auto justify-end">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              text="이전"
              aria-label="이전 페이지"
              onClick={handlePrev}
              aria-disabled={!canPrev}
              className={canPrev ? undefined : "pointer-events-none opacity-50"}
            />
          </PaginationItem>
          <PaginationItem>
            <span className="px-3 tabular-nums">
              {pageIndex + 1} / {pageCount}
            </span>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href="#"
              text="다음"
              aria-label="다음 페이지"
              onClick={handleNext}
              aria-disabled={!canNext}
              className={canNext ? undefined : "pointer-events-none opacity-50"}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
