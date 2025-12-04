import { format as dateFnsFormat } from "date-fns";
import { toZonedTime } from "date-fns-tz";

const BOLIVIA_TIMEZONE = "America/La_Paz"; // UTC-4

/**
 * Formats a date to Bolivia timezone (UTC-4)
 * @param date - Date to format (can be string or Date object)
 * @param formatStr - Format string for date-fns
 * @returns Formatted date string in Bolivia timezone
 */
export function formatBoliviaDate(date: string | Date | null | undefined, formatStr: string): string {
    if (!date) return "N/A";

    const dateObj = typeof date === "string" ? new Date(date) : date;

    if (isNaN(dateObj.getTime())) {
        return "Fecha inválida";
    }

    try {
        const zonedDate = toZonedTime(dateObj, BOLIVIA_TIMEZONE);
        return dateFnsFormat(zonedDate, formatStr);
    } catch (error) {
        console.error("Error formatting date:", error);
        return "Error fecha";
    }
}
