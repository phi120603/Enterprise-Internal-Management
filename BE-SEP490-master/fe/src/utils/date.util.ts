import { format } from "date-fns";
import { vi } from "date-fns/locale";

export type DateRange = {
  from?: Date;
  to?: Date;
};

export function formatDateVN(date: Date) {
  return format(date, "dd/MM/yyyy", { locale: vi });
}

export function formatDateISOToVN(iso?: string) {
  if (!iso) return "";
  return formatDateVN(new Date(iso));
}

export function formatDateTimeVN(date: Date) {
  return format(date, "dd/MM/yyyy HH:mm", { locale: vi });
}

export function formatDateTimeISOToVN(iso?: string) {
  if (!iso) return "";
  return formatDateTimeVN(new Date(iso));
}

export function formatDateRangeVN(range?: DateRange) {
  if (!range?.from) return "";

  const { from, to } = range;

  if (!to) {
    return formatDateVN(from);
  }

  // same day
  if (from.getTime() === to.getTime()) {
    return formatDateVN(from);
  }

  const sameYear = from.getFullYear() === to.getFullYear();
  const sameMonth = sameYear && from.getMonth() === to.getMonth();

  if (sameMonth) {
    return `${from.getDate()} - ${to.getDate()}/${from.getMonth() + 1}/${from.getFullYear()}`;
  }

  if (sameYear) {
    return `${from.getDate()}/${from.getMonth() + 1} - ${to.getDate()}/${to.getMonth() + 1}/${from.getFullYear()}`;
  }

  return `${formatDateVN(from)} - ${formatDateVN(to)}`;
}

export function formatDateForApi(date?: Date) {
  if (!date) return undefined;
  return format(date, "yyyy-MM-dd");
}

export function formatDateRangeForApi(range?: DateRange) {
  return {
    from: formatDateForApi(range?.from),
    to: formatDateForApi(range?.to),
  };
}

export function getVNFileTimestamp(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");

  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();

  const hour = pad(date.getHours());
  const minute = pad(date.getMinutes());
  const second = pad(date.getSeconds());

  return `${day}-${month}-${year} ${hour}-${minute}-${second}`;
}
