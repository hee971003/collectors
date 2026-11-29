import "server-only";

import { z } from "zod";
import { NOTICE_PROPERTY, NOTICE_SOURCE_SUBMISSION } from "@/lib/notion/properties";
import type { NoticeItem } from "@/types/notice";

// Notion 페이지 응답에서 쓰는 부분만 검증한다. 속성 값은 타입마다 모양이 달라 개별로 좁힌다.
const pageSchema = z.object({
  id: z.string(),
  last_edited_time: z.string(),
  in_trash: z.boolean().optional(),
  properties: z.record(z.string(), z.unknown()),
});

const richTextSchema = z.array(z.object({ plain_text: z.string() }));
const titlePropSchema = z.object({ type: z.literal("title"), title: richTextSchema });
const richTextPropSchema = z.object({ type: z.literal("rich_text"), rich_text: richTextSchema });
const selectPropSchema = z.object({
  type: z.literal("select"),
  select: z.object({ name: z.string() }).nullable(),
});
const datePropSchema = z.object({
  type: z.literal("date"),
  date: z.object({ start: z.string(), end: z.string().nullable().optional() }).nullable(),
});
const checkboxPropSchema = z.object({ type: z.literal("checkbox"), checkbox: z.boolean() });
const urlPropSchema = z.object({ type: z.literal("url"), url: z.string().nullable() });

export const queryResponseSchema = z.object({
  results: z.array(z.unknown()),
  has_more: z.boolean(),
  next_cursor: z.string().nullable(),
});

type Properties = Record<string, unknown>;

function joinPlainText(parts: { plain_text: string }[]): string {
  return parts.map((part) => part.plain_text).join("");
}

function readTitle(properties: Properties): string {
  const parsed = titlePropSchema.safeParse(properties[NOTICE_PROPERTY.title]);
  return parsed.success ? joinPlainText(parsed.data.title).trim() : "";
}

function readText(properties: Properties, name: string): string | null {
  const parsed = richTextPropSchema.safeParse(properties[name]);
  if (!parsed.success) {
    return null;
  }
  const text = joinPlainText(parsed.data.rich_text).trim();
  return text === "" ? null : text;
}

function readSelect(properties: Properties, name: string): string | null {
  const parsed = selectPropSchema.safeParse(properties[name]);
  return parsed.success ? (parsed.data.select?.name ?? null) : null;
}

function readDate(properties: Properties, name: string): { start: string | null; end: string | null } {
  const parsed = datePropSchema.safeParse(properties[name]);
  if (!parsed.success || parsed.data.date === null) {
    return { start: null, end: null };
  }
  return { start: parsed.data.date.start, end: parsed.data.date.end ?? null };
}

function readCheckbox(properties: Properties, name: string): boolean {
  const parsed = checkboxPropSchema.safeParse(properties[name]);
  return parsed.success ? parsed.data.checkbox : false;
}

// 날짜 시각이 섞여 있어도 일자(YYYY-MM-DD)만 쓴다. Date 객체를 거치면 시간대 때문에 하루가 밀릴 수 있다.
function toDateOnly(value: string | null): string | null {
  return value === null || value.length < 10 ? null : value.slice(0, 10);
}

// 외부 링크는 http·https만 허용한다(PRD M4-03). 그 외 스킴(javascript: 등)은 버린다.
function readLinkUrl(properties: Properties): string | null {
  const parsed = urlPropSchema.safeParse(properties[NOTICE_PROPERTY.linkUrl]);
  const value = parsed.success ? (parsed.data.url?.trim() ?? "") : "";
  if (value === "") {
    return null;
  }
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:" ? value : null;
  } catch {
    return null;
  }
}

// 페이지 하나를 공지로 바꾼다. 제목이 비었거나 휴지통 항목이면 null이라 목록에서 빠진다.
export function mapNoticePage(page: unknown): NoticeItem | null {
  const parsed = pageSchema.safeParse(page);
  if (!parsed.success || parsed.data.in_trash === true) {
    return null;
  }
  const { id, last_edited_time: lastEditedAt, properties } = parsed.data;

  const title = readTitle(properties);
  if (title === "") {
    return null;
  }

  const eventDate = readDate(properties, NOTICE_PROPERTY.eventDate);
  return {
    id,
    title,
    body: readText(properties, NOTICE_PROPERTY.body) ?? "",
    pinned: readCheckbox(properties, NOTICE_PROPERTY.pinned),
    category: readSelect(properties, NOTICE_PROPERTY.category),
    collectionTag: readText(properties, NOTICE_PROPERTY.collectionTag),
    eventStartDate: toDateOnly(eventDate.start),
    eventEndDate: toDateOnly(eventDate.end),
    linkUrl: readLinkUrl(properties),
    source: readSelect(properties, NOTICE_PROPERTY.source) === NOTICE_SOURCE_SUBMISSION ? "SUBMISSION" : "ADMIN",
    publishedAt: readDate(properties, NOTICE_PROPERTY.publishedAt).start,
    lastEditedAt,
  };
}
