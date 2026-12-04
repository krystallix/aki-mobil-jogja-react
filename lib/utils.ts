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

export function formatGaransi(raw?: string | number | null): string | null {
    if (raw === null || raw === undefined) return null;
    const str = String(raw).trim();
    if (!str || str === '-') return null;
    const match = str.match(/\d+(?:[.,]\d+)?/);
    if (!match) return null;
    const num = Number(match[0].replace(',', '.'));
    if (/tahun|thn/i.test(str) && !Number.isNaN(num)) {
        return `${num * 12} Bulan`;
    }
    return `${match[0]} Bulan`;
}
