import { NgbDateStruct, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap';
import { padNumber } from './utils';

export type DateFormat = 'iso' | 'finnish';

export interface ParsedDateTime {
  date: NgbDateStruct | null;
  time: NgbTimeStruct | null;
  isValid: boolean;
}

export function dateStructToVisibleDate(date: NgbDateStruct | null | undefined): string | null {
  return date ? formatDateStruct(date, 'finnish') : null;
}

export function dateStructToIsoDate(date: NgbDateStruct | null | undefined): string | null {
  return date ? formatDateStruct(date, 'iso') : null;
}

export function dateStructToDate(date: NgbDateStruct | null | undefined): Date | null {
  const result = date ? new Date(date.year, date.month - 1, date.day) : null;
  if (date && result) {
    if (result.getFullYear() !== date.year || result.getMonth() + 1 !== date.month || result.getDate() !== date.day) {
      return null;
    }
  }
  return result;
}

export function visibleDateToDateStruct(value: string | null | undefined): NgbDateStruct | null {
  return parseDateStruct((value ?? '').trim(), 'finnish');
}

export function isoDateToDateStruct(value: string | null | undefined): NgbDateStruct | null {
  return parseDateStruct((value ?? '').trim(), 'iso');
}

export function dateToDateStruct(value: Date | null | undefined): NgbDateStruct | null {
  return value
    ? {
        day: value.getDate(),
        month: value.getMonth() + 1,
        year: value.getFullYear(),
      }
    : null;
}

export function parseIsoDateTime(value: string): ParsedDateTime {
  return parseDateTime(value, 'iso');
}

export function parseDisplayDateTime(value: string): ParsedDateTime {
  const result = parseDateTime(value, 'finnish');
  if (!result.isValid) {
    const isoResult = parseIsoDateTime(value);
    if (isoResult.isValid) {
      return isoResult;
    }
  }
  return result;
}

export function formatIsoDateTime(
  date: NgbDateStruct | null,
  time: NgbTimeStruct | null,
): string {
  return formatDateTime(date, time, 'iso');
}

export function formatDisplayDateTime(
  date: NgbDateStruct | null,
  time: NgbTimeStruct | null,
): string {
  return formatDateTime(date, time, 'finnish');
}

function parseDateStruct(
  value: string,
  format: DateFormat,
): NgbDateStruct | null {
  const match = (
    format === 'iso'
      ? /^(\d{4})-(\d{1,2})-(\d{1,2})$/
      : /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/
  ).exec(value);

  if (!match) {
    return null;
  }

  const [first, month, last] = match.slice(1).map((part) => parseInt(part, 10));

  const date = format === 'iso'
    ? { year: first, month, day: last }
    : { day: first, month, year: last };

  return isValidDateStruct(date) ? date : null;
}

function formatDateStruct(date: NgbDateStruct, format: DateFormat): string {
  const year = date.year;
  const month = padNumber(date.month);
  const day = padNumber(date.day);

  return format === 'finnish'
    ? `${day}.${month}.${year}`
    : `${year}-${month}-${day}`;
}

function parseDateTime(
  value: string,
  format: DateFormat,
): ParsedDateTime {
  const parts = value.trim().replace(/\s+/g, ' ').split(format === 'iso' ? 'T' : ' ');
  const [datePart, timePart] = parts;

  const date = parseDateStruct(datePart, format);

  const timeMatch =
    timePart && /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(timePart);
  let time = timeMatch
    ? {
        hour: parseInt(timeMatch[1], 10),
        minute: parseInt(timeMatch[2], 10),
        second: timeMatch[3] ? parseInt(timeMatch[3], 10) : 0,
      }
    : null;
  time = time && isValidTimeStruct(time) ? time : null;

  const isValid = !!date && (!timePart || !!time) && parts.length <= 2;

  return { date, time, isValid };
}

function formatDateTime(
  date: NgbDateStruct | null,
  time: NgbTimeStruct | null,
  format: DateFormat,
): string {
  if (!date) {
    return '';
  }

  const dateString = formatDateStruct(date, format);

  const timeString = time
    ? [time.hour, time.minute, time.second]
        .map((part) => padNumber(part))
        .join(':')
    : '';

  return `${dateString}${timeString ? (format === 'iso' ? 'T' : ' ') + timeString : ''}`;
}

function isValidDateStruct(date: NgbDateStruct): boolean {
  const dateObj = dateStructToDate(date);
  return dateObj !== null;
}

function isValidTimeStruct(time: NgbTimeStruct): boolean {
  return (
    time.hour >= 0 &&
    time.hour < 24 &&
    time.minute >= 0 &&
    time.minute < 60 &&
    time.second >= 0 &&
    time.second < 60
  );
}
