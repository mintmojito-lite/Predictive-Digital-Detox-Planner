export type ActionType = 'BLOCK' | 'PRIORITIZE' | 'DELIVER';

export interface ScheduleEntry {
    cls: number;
    action: ActionType;
    recommendation: string;
}

export interface ScheduleData {
    [time: string]: ScheduleEntry;
}

export interface ParsedScheduleItem extends ScheduleEntry {
    time: string;
    originalTime: string;
}
