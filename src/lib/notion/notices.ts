import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { env, getNotionNoticeConfig } from "@/lib/env";
import { SAMPLE_NOTICES } from "@/lib/mock/notices";
import { notionRequest, NotionApiError } from "@/lib/notion/client";
import { mapNoticePage, queryResponseSchema } from "@/lib/notion/notice-mapper";
import { NOTICE_PROPERTY, NOTICE_STATUS_PUBLISHED } from "@/lib/notion/properties";
import type { NoticeItem, NoticeListResult } from "@/types/notice";

export const NOTICES_CACHE_TAG = "notices";
const PAGE_SIZE_MAX = 100; // Notion 쿼리의 page_size 상한
const LIST_LIMIT_MAX = 200; // 전체 목록 조회 상한. 커서를 이어 받다가 이 수에서 멈춘다.
const MAX_PAGES = 5; // 커서 반복 횟수 안전장치

const databaseSchema = z.object({
  data_sources: z.array(z.object({ id: z.string() })),
});

// 공지 데이터를 불러올 수 없을 때(키 미설정 등) 쓰는 에러.
export class NoticeSourceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NoticeSourceError";
  }
}

// 데이터베이스 ID로 첫 번째 data source ID를 찾는다. (2025-09-03 버전부터 쿼리는 data source 기준이다.)
async function resolveDataSourceId(apiKey: string, databaseId: string): Promise<string> {
  const json = await notionRequest(`/v1/databases/${encodeURIComponent(databaseId)}`, { method: "GET", apiKey });
  const parsed = databaseSchema.parse(json);
  const first = parsed.data_sources[0];
  if (first === undefined) {
    throw new NoticeSourceError("Notion 데이터베이스에 data source가 없습니다.");
  }
  return first.id;
}

type FetchResult = { ok: true; items: NoticeItem[] } | { ok: false; message: string };

// 게시된 공지만, 고정 우선·게시일 최신순으로 limit건까지 가져온다.
// 캐시 범위 안에서 던진 오류는 프리렌더 빌드를 실패시키므로, 실패도 값으로 돌려준다.
// 실패 결과는 cacheLife("seconds")로 프리렌더에서 제외하고 요청 시점에 다시 시도하게 해, 일시 장애가 정적 셸에 굳지 않게 한다.
async function fetchPublishedNotices(limit: number): Promise<FetchResult> {
  "use cache";
  cacheTag(NOTICES_CACHE_TAG);

  try {
    const items = await queryPublishedNotices(limit);
    cacheLife({ stale: 300, revalidate: 600, expire: 86400 });
    return { ok: true, items };
  } catch (error) {
    cacheLife("seconds");
    return { ok: false, message: describeError(error) };
  }
}

async function queryPublishedNotices(limit: number): Promise<NoticeItem[]> {
  const config = getNotionNoticeConfig();
  if (config === null) {
    throw new NoticeSourceError("NOTION_API_KEY 또는 NOTION_NOTICE_DATABASE_ID가 설정되지 않았습니다.");
  }

  const dataSourceId = await resolveDataSourceId(config.apiKey, config.databaseId);
  const items: NoticeItem[] = [];
  let cursor: string | undefined;

  for (let page = 0; page < MAX_PAGES && items.length < limit; page += 1) {
    const json = await notionRequest(`/v1/data_sources/${encodeURIComponent(dataSourceId)}/query`, {
      method: "POST",
      apiKey: config.apiKey,
      body: {
        filter: { property: NOTICE_PROPERTY.status, select: { equals: NOTICE_STATUS_PUBLISHED } },
        sorts: [
          { property: NOTICE_PROPERTY.pinned, direction: "descending" },
          { property: NOTICE_PROPERTY.publishedAt, direction: "descending" },
        ],
        page_size: Math.min(limit - items.length, PAGE_SIZE_MAX),
        start_cursor: cursor,
        result_type: "page",
      },
    });
    const response = queryResponseSchema.parse(json);
    for (const result of response.results) {
      const notice = mapNoticePage(result);
      if (notice !== null) {
        items.push(notice);
      }
    }
    if (!response.has_more || response.next_cursor === null) {
      break;
    }
    cursor = response.next_cursor;
  }

  return items.slice(0, limit);
}

// 개발 환경 폴백용. 백엔드 샘플을 화면에서 쓰는 공지 형태로 바꾼다.
function getSampleNotices(limit: number): NoticeItem[] {
  return SAMPLE_NOTICES.slice(0, limit).map((notice) => ({
    id: String(notice.id),
    title: notice.title,
    body: notice.body,
    pinned: false,
    category: null,
    collectionTag: notice.collectionTag,
    eventStartDate: notice.eventStartDate,
    eventEndDate: notice.eventEndDate,
    linkUrl: notice.linkUrl,
    source: notice.source,
    publishedAt: notice.publishedAt,
    lastEditedAt: notice.updatedAt,
  }));
}

function describeError(error: unknown): string {
  return error instanceof NotionApiError || error instanceof NoticeSourceError ? error.message : "공지를 불러오지 못했습니다.";
}

/**
 * 공지 목록을 가져온다.
 * - 개발(NODE_ENV=development): 키 미설정·호출 실패 시 샘플로 폴백한다. 화면 작업이 Notion 없이도 막히지 않게 하기 위해서다.
 * - 운영: 폴백하지 않고 오류를 던진다. 샘플이 실제 공지처럼 보이면 안 되기 때문이다. 호출한 쪽(error.tsx)이 오류 화면을 보여 준다.
 */
export async function getNotices(limit: number = LIST_LIMIT_MAX): Promise<NoticeListResult> {
  const safeLimit = Math.max(1, Math.min(limit, LIST_LIMIT_MAX));
  const result = await fetchPublishedNotices(safeLimit);
  if (result.ok) {
    return { items: result.items, isFallback: false };
  }
  if (env.isDevelopment) {
    console.warn(`[notion] 공지 조회 실패, 샘플로 대체합니다: ${result.message}`);
    return { items: getSampleNotices(safeLimit), isFallback: true };
  }
  console.error(`[notion] 공지 조회 실패: ${result.message}`);
  throw new NoticeSourceError(result.message);
}
