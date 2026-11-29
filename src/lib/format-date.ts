// 백엔드 LocalDateTime(예: 2026-11-28T16:59:23) 또는 날짜 문자열을 "2026-11-28 16:59" 형식으로 바꾼다.
// Date 객체를 거치지 않는다. 브라우저 시간대에 따라 값이 밀리는 것을 막기 위해서다.
const DATE_TIME_PATTERN = /^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/;

export function formatDateTime(value: string | null | undefined): string {
  if (value === null || value === undefined || value.trim() === "") {
    return "-";
  }
  const matched = DATE_TIME_PATTERN.exec(value.trim());
  if (matched === null) {
    // 예상하지 못한 형식이면 원본을 그대로 보여 준다.
    return value;
  }
  const [, date, time] = matched;
  return time === undefined ? date : `${date} ${time}`;
}
