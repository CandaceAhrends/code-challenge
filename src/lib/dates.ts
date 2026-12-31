const BANK_TIME_ZONE = 'America/New_York';

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

const dateTimeFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: BANK_TIME_ZONE,
});

/** Formats a calendar date from the API, such as "2026-12-01". */
export function formatDate(date: string): string {
  return dateFormat.format(new Date(date));
}

/** Formats a timestamp from the API, such as "2026-12-01T15:30:00Z", in the bank's time zone. */
export function formatDateTime(timestamp: string): string {
  return dateTimeFormat.format(new Date(timestamp));
}
