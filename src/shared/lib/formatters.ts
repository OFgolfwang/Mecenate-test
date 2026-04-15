const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 60 * SECONDS_PER_MINUTE;
const SECONDS_PER_DAY = 24 * SECONDS_PER_HOUR;
const SECONDS_PER_MONTH = 30 * SECONDS_PER_DAY;

const STAT_THOUSANDS_THRESHOLD = 1_000;
const STAT_MILLIONS_THRESHOLD = 1_000_000;

export function formatStatCount(count: number): string {
  if (count >= STAT_MILLIONS_THRESHOLD) {
    return `${(count / STAT_MILLIONS_THRESHOLD).toFixed(1)}M`;
  }
  if (count >= STAT_THOUSANDS_THRESHOLD) {
    return `${(count / STAT_THOUSANDS_THRESHOLD).toFixed(1)}K`;
  }
  return String(count);
}

export function formatRelativeDate(isoDateString: string): string {
  const postDate = new Date(isoDateString);
  const nowDate = new Date();
  const differenceInSeconds = Math.floor((nowDate.getTime() - postDate.getTime()) / 1000);

  if (differenceInSeconds < SECONDS_PER_MINUTE) return 'только что';
  if (differenceInSeconds < SECONDS_PER_HOUR)
    return `${Math.floor(differenceInSeconds / SECONDS_PER_MINUTE)} мин`;
  if (differenceInSeconds < SECONDS_PER_DAY)
    return `${Math.floor(differenceInSeconds / SECONDS_PER_HOUR)} ч`;
  if (differenceInSeconds < SECONDS_PER_MONTH)
    return `${Math.floor(differenceInSeconds / SECONDS_PER_DAY)} д`;

  return postDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
}
