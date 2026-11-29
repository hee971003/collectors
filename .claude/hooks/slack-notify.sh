#!/usr/bin/env bash
# Claude Code 훅 → Slack Incoming Webhook 알림 스크립트
#
# 사용법: slack-notify.sh <permission|done>
#   permission : Notification(permission_prompt) 훅 — 권한 승인 대기 중
#   done       : Stop 훅 — Claude의 응답(작업)이 끝남
# 입력: 훅이 stdin으로 전달하는 JSON
# 웹훅 URL 탐색 순서: 환경변수 SLACK_WEBHOOK_URL
#   → 프로젝트 루트(.env, .env.local)의 SLACK_WEBHOOK_URL
#   → ~/.claude/hooks/slack-webhook-url 첫 줄 (저장소 밖)
# 테스트: SLACK_NOTIFY_DRY_RUN=1 이면 전송하지 않고 페이로드만 출력
#
# 알림 실패가 Claude 작업을 방해하면 안 되므로 항상 exit 0 으로 끝낸다.

set -u

KIND="${1:-}"
# 로그는 프로젝트 훅 폴더에, 웹훅 URL 파일(비밀값)은 저장소 밖 전역 경로에 둔다.
HOOK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
URL_FILE="${SLACK_WEBHOOK_URL_FILE:-$HOME/.claude/hooks/slack-webhook-url}"
LOG_FILE="$HOOK_DIR/slack-notify.log"

command -v jq >/dev/null 2>&1 || exit 0

INPUT="$(cat)"

WEBHOOK_URL="${SLACK_WEBHOOK_URL:-}"

# 프로젝트 .env / .env.local 에서 SLACK_WEBHOOK_URL 한 줄만 추출한다. (source 하지 않음)
# Slack 웹훅 주소(https://hooks.slack.com/)가 아니면 무시한다.
read_url_from_env_file() {
  local file="$1" line
  [ -f "$file" ] || return 0
  line="$(grep -E '^[[:space:]]*(export[[:space:]]+)?SLACK_WEBHOOK_URL=' "$file" 2>/dev/null | tail -n 1)" || true
  [ -n "$line" ] || return 0
  line="${line#*=}"
  line="${line%$'\r'}"
  line="${line#"${line%%[![:space:]]*}"}"
  line="${line%"${line##*[![:space:]]}"}"
  line="${line#[\"\']}"
  line="${line%[\"\']}"
  case "$line" in
    https://hooks.slack.com/*) printf '%s' "$line" ;;
  esac
}

if [ -z "$WEBHOOK_URL" ]; then
  PROJECT_DIR="${CLAUDE_PROJECT_DIR:-$(printf '%s' "$INPUT" | jq -r '.cwd // empty' 2>/dev/null)}"
  if [ -n "$PROJECT_DIR" ]; then
    for f in "$PROJECT_DIR/.env" "$PROJECT_DIR/.env.local"; do
      WEBHOOK_URL="$(read_url_from_env_file "$f")"
      [ -n "$WEBHOOK_URL" ] && break
    done
  fi
fi

if [ -z "$WEBHOOK_URL" ] && [ -f "$URL_FILE" ]; then
  read -r WEBHOOK_URL < "$URL_FILE" || true
fi
# URL이 없으면 조용히 종료 (드라이런은 URL 없이도 페이로드 확인 가능)
if [ -z "$WEBHOOK_URL" ] && [ "${SLACK_NOTIFY_DRY_RUN:-}" != "1" ]; then
  exit 0
fi

# 알림 전송 시각 (로컬 시간대)
NOW="$(date '+%Y-%m-%d %H:%M:%S')"

# Slack mrkdwn에서 <!channel>, <url|text> 같은 특수 구문이 해석되지 않도록 &, <, > 이스케이프
JQ_COMMON='
  def esc: gsub("&"; "&amp;") | gsub("<"; "&lt;") | gsub(">"; "&gt;");
  def clip($n): if length > $n then .[0:$n] + "…" else . end;
  (.hook_event_name // $kindEvent) as $event
  | ((.cwd // "") | split("/") | last // "") as $project
  | (if $project == "" then "" else " · `\($project)`" end) as $label
'

case "$KIND" in
  permission)
    # message 예: "Claude needs your permission to use Bash"
    TEXT="$(printf '%s' "$INPUT" | jq -r --arg now "$NOW" --arg kindEvent "Notification" "$JQ_COMMON"'
      | "🔐 *권한 요청*\($label)\n"
        + "• 상태: \($event)\n• 시간: \($now)\n"
        + ((.message // "Claude가 권한 승인을 기다리고 있습니다.") | clip(300) | esc)
    ' 2>/dev/null)" ;;
  done)
    # 마지막 응답을 300자까지만 요약으로 첨부 (민감 정보가 길게 전송되지 않도록 제한)
    TEXT="$(printf '%s' "$INPUT" | jq -r --arg now "$NOW" --arg kindEvent "Stop" "$JQ_COMMON"'
      | ((.last_assistant_message // "") | gsub("^\\s+|\\s+$"; "")) as $msg
      | "✅ *작업 완료*\($label)\n• 상태: \($event)\n• 시간: \($now)"
        + (if $msg == "" then "" else "\n" + ($msg | clip(300) | esc) end)
    ' 2>/dev/null)" ;;
  *)
    exit 0 ;;
esac

[ -n "${TEXT:-}" ] || exit 0

PAYLOAD="$(jq -n --arg text "$TEXT" '{text: $text}')" || exit 0

if [ "${SLACK_NOTIFY_DRY_RUN:-}" = "1" ]; then
  printf '%s\n' "$PAYLOAD"
  exit 0
fi

CODE="$(curl -sS -o /dev/null -w '%{http_code}' --max-time 5 \
  -X POST -H 'Content-type: application/json' \
  --data "$PAYLOAD" "$WEBHOOK_URL" 2>>"$LOG_FILE")" || true

# 전송 실패 시에만 로그를 남겨 원인 추적 (HTTP 200이 아니면 실패)
if [ "$CODE" != "200" ]; then
  printf '%s HTTP %s (%s)\n' "$(date '+%F %T')" "${CODE:-없음}" "$KIND" >> "$LOG_FILE"
fi

exit 0
