import type { TimeSlot } from './constants.ts';

export const BOOKING_ID_PATTERN = /^RBS-[0-9]{8}-[A-Z0-9]{4}$/;
export const PHONE_PATTERN = /^[+]?[0-9\s\-]{10,16}$/;
export const DATE_PATTERN = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
export const SLOT_KEY_PATTERN = /^[0-9]{4}-[0-9]{2}-[0-9]{2}_[A-Za-z0-9]+$/;
export const IMAGE_URL_PATTERN = /^(https:\/\/|\/assets\/aistudio\/).+$/;

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function buildSlotKey(dateStr: string, timeSlot: TimeSlot): string {
  const compactSlot = timeSlot.replace(/[^A-Za-z0-9]/g, '');
  return `${dateStr}_${compactSlot}`;
}

export function generateBookingId(dateStr: string): string {
  const compactDate = dateStr.replace(/-/g, '');
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const values = new Uint8Array(4);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(values);
    for (let i = 0; i < 4; i++) {
      suffix += alphabet[values[i] % alphabet.length];
    }
  } else {
    for (let i = 0; i < 4; i++) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }
  return `RBS-${compactDate}-${suffix}`;
}

export function isValidPhoneNumber(phone: string): boolean {
  const trimmed = phone.trim();
  if (!PHONE_PATTERN.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

export function isFutureOrTodayDate(dateStr: string): boolean {
  if (!DATE_PATTERN.test(dateStr)) return false;
  return dateStr >= getTodayDateString();
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.length < 5 || trimmed.length > 1000) return false;
  return IMAGE_URL_PATTERN.test(trimmed);
}

export function formatReadableDate(dateStr: string): string {
  if (!DATE_PATTERN.test(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
