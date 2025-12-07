import type { ScheduleData, ParsedScheduleItem } from '../types';

export const parseScheduleData = (data: ScheduleData): ParsedScheduleItem[] => {
    // Convert object to array
    const entries = Object.entries(data).map(([time, details]) => ({
        time,
        originalTime: time,
        ...details,
    }));

    // Sort by time
    // The time format is "HH:MM AM/PM"
    // We need to parse this to sort correctly.

    const parseTime = (timeStr: string) => {
        const [time, modifier] = timeStr.split(' ');
        let [hours, minutes] = time.split(':');
        let hoursInt = parseInt(hours);

        if (hoursInt === 12) {
            hoursInt = 0;
        }
        if (modifier === 'PM') {
            hoursInt += 12;
        }

        // Adjust logic: 05:00 PM is 17:00. 
        // Wait, let's just use a date object for comparison or simple conversion.
        // 12:00 AM -> 0
        // 01:00 AM -> 1
        // 12:00 PM -> 12
        // 01:00 PM -> 13

        return hoursInt * 60 + parseInt(minutes);
    };

    // However, the schedule might start from any time.
    // Assuming a standard 24h cycle, usually starting from morning or just linear.
    // Let's sort simply by time value.

    return entries.sort((a, b) => {
        // Special case handling if the schedule wraps around days? 
        // The prompt implies a 24-hour cycle. 
        // Let's assume standard day sorting 12AM -> 11PM.
        // But wait, the input starts at 05:00 PM. 
        // Is it a rolling 24h window? Yes likely.
        // If we just sort by absolute time, we get 12 AM first.
        // Let's keep the order based on standard clock time (00:00 - 23:59).

        return parseTime(a.time) - parseTime(b.time);
    });
};
