const KST_OFFSET_HOURS = 9;
const START_HOUR = 7;
const END_HOUR = 18;

/** 오전 7시 발송 크론이 서버를 깨우면 그때부터 오후 6시 전까지만 깨워 둔다(한국 시간). 서버 시간대와 무관하다. */
export function isKeepAliveTime(now: Date): boolean {
  const hour = (now.getUTCHours() + KST_OFFSET_HOURS) % 24;

  return hour >= START_HOUR && hour < END_HOUR;
}
