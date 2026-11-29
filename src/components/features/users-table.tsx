"use client";

import {
  type Column,
  type ColumnDef,
  type FilterFn,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, Ellipsis } from "lucide-react";
import { useState } from "react";
import { useDebounceValue } from "usehooks-ts";
import { DataPagination } from "@/components/common/data-pagination";
import { FallbackNotice } from "@/components/common/fallback-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUsers } from "@/hooks/use-users";
import { formatDateTime } from "@/lib/format-date";
import { getUserStatusMeta } from "@/lib/user-status";
import type { User } from "@/types/legacy-user";

const PAGE_SIZE = 5;

// 좁은 화면에서 숨길 열. 덜 중요한 열부터 감춘다.
const HIDDEN_BELOW_CLASS: Partial<Record<string, string>> = {
  role: "hidden md:table-cell",
  createdAt: "hidden sm:table-cell",
};

// 이름·이메일·역할에서 검색어를 찾는다(대소문자 무시).
function matchesKeyword(user: User, keyword: string): boolean {
  const normalized = keyword.trim().toLowerCase();
  if (normalized === "") return true;
  return [user.name, user.email, user.role ?? ""].some((field) =>
    field.toLowerCase().includes(normalized),
  );
}

// TanStack Table의 전역 필터. 검색어를 행 데이터에 적용한다.
const filterByKeyword: FilterFn<User> = (row, _columnId, filterValue) =>
  matchesKeyword(row.original, String(filterValue ?? ""));

// 정렬 가능한 열 머리글. 누를 때마다 오름차순과 내림차순이 번갈아 바뀐다.
function SortableHeader({ label, column }: { label: string; column: Column<User, unknown> }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {label}
      <ArrowUpDown data-icon="inline-end" />
    </Button>
  );
}

// 행마다 붙는 작업 메뉴. 실제 동작은 프로젝트의 API에 맞춰 연결한다.
function RowActions({ name }: { name: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`${name} 작업 메뉴`}>
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>작업</DropdownMenuLabel>
        <DropdownMenuItem>상세 보기</DropdownMenuItem>
        <DropdownMenuItem>상태 변경</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const columns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <SortableHeader label="이름" column={column} />,
    cell: ({ row }) => (
      <div>
        <div className="font-medium">{row.original.name}</div>
        <div className="text-xs text-muted-foreground">{row.original.email}</div>
      </div>
    ),
  },
  {
    accessorKey: "role",
    header: "역할",
  },
  {
    accessorKey: "status",
    header: "상태",
    cell: ({ row }) => {
      const meta = getUserStatusMeta(row.original.status);
      return <Badge variant={meta.variant}>{meta.label}</Badge>;
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => <SortableHeader label="가입일" column={column} />,
    // 정렬은 원본 문자열(ISO 형식)로 하고, 화면에만 보기 좋은 형식을 쓴다.
    cell: ({ row }) => formatDateTime(row.original.createdAt),
  },
  {
    id: "actions",
    header: () => <span className="sr-only">작업</span>,
    cell: ({ row }) => <RowActions name={row.original.name} />,
    enableSorting: false,
  },
];

// 검색(디바운스) → 정렬 → 페이지 나누기를 TanStack Table이 처리하는 사용자 표.
export function UsersTable() {
  const { data, isLoading, isFallback, error, refetch } = useUsers();
  const [query, setQuery] = useState("");
  const [debouncedQuery] = useDebounceValue(query, 300);
  const [sorting, setSorting] = useState<SortingState>([{ id: "createdAt", desc: true }]);

  const table = useReactTable({
    data: data ?? [],
    columns,
    state: { sorting, globalFilter: debouncedQuery },
    onSortingChange: setSorting,
    globalFilterFn: filterByKeyword,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: PAGE_SIZE } },
  });

  const rows = table.getRowModel().rows;

  return (
    <div className="space-y-4">
      <FallbackNotice isFallback={isFallback} error={error} onRetry={refetch} />

      <Input
        type="search"
        placeholder="이름, 이메일, 역할로 검색"
        aria-label="사용자 검색"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="max-w-sm"
      />

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id} className={HIDDEN_BELOW_CLASS[header.column.id]}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {rows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                      검색 결과가 없습니다.
                    </TableCell>
                  </TableRow>
                ) : (
                  rows.map((row) => (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className={HIDDEN_BELOW_CLASS[cell.column.id]}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <DataPagination table={table} />
        </>
      )}
    </div>
  );
}
