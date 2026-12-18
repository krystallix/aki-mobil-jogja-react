import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDateWIB(date?: string | Date | null): string {
    if (!date) return '-';
    try {
        return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date(date));
    } catch {
        return '-';
    }
}

export function formatAmpere(raw?: string | number | null): string | null {
    if (raw === null || raw === undefined) return null;
    const str = String(raw).trim();
    if (!str || str === '-') return null;
    const match = str.match(/\d+(?:[.,]\d+)?/);
    if (!match) return null;
    return `${match[0]} Ah`;
}

export function formatVoltage(raw?: string | number | null): string | null {
    if (raw === null || raw === undefined) return null;
    const str = String(raw).trim();
    if (!str || str === '-') return null;
    const match = str.match(/\d+(?:[.,]\d+)?/);
    if (!match) return null;
    return `${match[0]}V`;
}

export function shouldHideGaransi(raw?: string | null): boolean {
    if (!raw) return false;
    const str = raw.trim();
    if (str === '-') return true;
    const match = str.match(/^(\d+(?:[.,]\d+)?)\s*(?:bln|bulan|thn|tahun)?$/i);
    if (match && Number(match[1].replace(',', '.')) === 0) return true;
    return false;
}

export function formatGaransi(raw?: string | number | null): string | null {
    if (raw === null || raw === undefined) return null;
    const str = String(raw).trim();
    if (!str || str === '-') return null;
    const match = str.match(/\d+(?:[.,]\d+)?/);
    if (!match) return null;
    const num = Number(match[0].replace(',', '.'));
    if (Number.isNaN(num) || num <= 0) return null;
    if (/tahun|thn/i.test(str)) {
        return `${num * 12} Bulan`;
    }
    return `${match[0]} Bulan`;
}
