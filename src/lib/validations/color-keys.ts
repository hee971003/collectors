import type { ColorKey } from "@/types/collection";

// 팔레트 12종. ColorKey 타입과 내용이 같아야 한다.
// satisfies는 잘못된 값만 잡으므로, 누락은 아래 AssertAllColorKeys로 컴파일 시점에 잡는다.
export const COLOR_KEYS = [
  "rose",
  "orange",
  "amber",
  "lime",
  "emerald",
  "teal",
  "sky",
  "blue",
  "violet",
  "pink",
  "slate",
  "stone",
] as const satisfies readonly ColorKey[];

// ColorKey 중 COLOR_KEYS에 없는 값이 있으면 never가 아니게 되어 컴파일 오류가 난다.
type MissingColorKeys = Exclude<ColorKey, (typeof COLOR_KEYS)[number]>;
export type AssertAllColorKeys = [MissingColorKeys] extends [never] ? true : never;
const ALL_COLOR_KEYS_COVERED: AssertAllColorKeys = true;
void ALL_COLOR_KEYS_COVERED;
