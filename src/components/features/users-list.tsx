"use client";

import { getCoreRowModel, getPaginationRowModel, useReactTable } from "@tanstack/react-table";
import { useMemo } from "react";
import { useLocalStorage } from "usehooks-ts";
import { DataPagination } from "@/components/common/data-pagination";
import { FallbackNotice } from "@/components/common/fallback-notice";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUsers } from "@/hooks/use-users";
import { getUserStatusMeta } from "@/lib/user-status";
import type { User, UserStatus } from "@/types/legacy-user";

const PAGE_SIZE = 4;

type StatusFilter = "ALL" | UserStatus;

const FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "ACTIVE", label: "활성" },
  { value: "PENDING", label: "대기" },
  { value: "INACTIVE", label: "비활성" },
];

const EMPTY_USERS: User[] = [];

function isStatusFilter(value: string): value is StatusFilter {
  return FILTER_OPTIONS.some((option) => option.value === value);
}

// 상태 탭으로 거른 사용자 카드 목록. 선택한 탭은 브라우저에 기억한다. 페이지 나누기는 TanStack Table이 맡는다.
export function UsersList() {
  const { data, isLoading, isFallback, error, refetch } = useUsers();
  // 서버 렌더와 첫 화면이 어긋나지 않도록 초기값을 나중에 읽는다.
  const [filter, setFilter] = useLocalStorage<StatusFilter>("users-list-filter", "ALL", {
    initializeWithValue: false,
  });

  const filteredUsers = useMemo<User[]>(() => {
    const users = data ?? EMPTY_USERS;
    return filter === "ALL" ? users : users.filter((user) => user.status === filter);
  }, [data, filter]);

  const table = useReactTable({
    data: filteredUsers,
    columns: [],
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: PAGE_SIZE } },
  });

  const rows = table.getRowModel().rows;

  return (
    <div className="space-y-4">
      <FallbackNotice isFallback={isFallback} error={error} onRetry={refetch} />

      <Tabs
        value={filter}
        onValueChange={(value) => {
          if (isStatusFilter(value)) setFilter(value);
        }}
      >
        <TabsList>
          {FILTER_OPTIONS.map((option) => (
            <TabsTrigger key={option.value} value={option.value}>
              {option.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isLoading && <Skeleton className="h-72 w-full" />}

      {!isLoading && rows.length === 0 && (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            해당 상태의 사용자가 없습니다.
          </CardContent>
        </Card>
      )}

      {!isLoading && rows.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {rows.map((row) => {
            const user = row.original;
            const meta = getUserStatusMeta(user.status);
            return (
              <li key={row.id}>
                <Card>
                  <CardContent className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{user.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant={meta.variant}>{meta.label}</Badge>
                      <span className="text-xs text-muted-foreground">{user.role ?? ""}</span>
                    </div>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      {!isLoading && <DataPagination table={table} />}
    </div>
  );
}
