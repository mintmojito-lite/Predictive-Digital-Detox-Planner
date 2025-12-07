import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import type { ParsedScheduleItem } from '../types';
import { motion } from 'framer-motion';

interface CognitiveLoadChartProps {
    data: ParsedScheduleItem[];
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload as ParsedScheduleItem;
        return (
            <div className="bg-card border border-border p-3 rounded-lg shadow-xl text-card-foreground backdrop-blur-md bg-opacity-90">
                <p className="font-bold text-sm mb-1">{data.originalTime}</p>
                <p className="text-secondary-foreground text-xs font-semibold">
                    CLS: <span className="text-primary">{data.cls}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                    {data.action}
                </p>
            </div>
        );
    }
    return null;
};

const getActionColor = (action: string) => {
    switch (action) {
        case 'BLOCK': return '#ef4444'; // red-500
        case 'PRIORITIZE': return '#eab308'; // yellow-500
        case 'DELIVER': return '#22c55e'; // green-500
        default: return '#8884d8';
    }
};

const CustomizedDot = (props: any) => {
    const { cx, cy, payload } = props;
    const color = getActionColor(payload.action);

    return (
        <svg x={cx - 6} y={cy - 6} width={12} height={12} fill={color} viewBox="0 0 1024 1024">
            <path d="M512 1024C229.248 1024 0 794.752 0 512S229.248 0 512 0s512 229.248 512 512-229.248 512-512 512z" />
        </svg>
    );
};

export const CognitiveLoadChart: React.FC<CognitiveLoadChartProps> = ({ data }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-[400px] bg-card/50 rounded-xl p-4 border border-white/5 backdrop-blur-sm relative"
        >
            <h3 className="text-lg font-semibold mb-4 text-foreground/90 pl-2">24h Cognitive Load & Actions</h3>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{
                        top: 20,
                        right: 30,
                        left: -10,
                        bottom: 0,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                    <XAxis
                        dataKey="originalTime"
                        tick={{ fill: 'rgba(156, 163, 175, 0.8)', fontSize: 10 }}
                        interval={3}
                        stroke="rgba(255,255,255,0.1)"
                    />
                    <YAxis
                        tick={{ fill: 'rgba(156, 163, 175, 0.8)', fontSize: 10 }}
                        stroke="rgba(255,255,255,0.1)"
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.2)' }} />

                    <Line
                        type="monotone"
                        dataKey="cls"
                        stroke="hsl(var(--primary))"
                        strokeWidth={3}
                        dot={<CustomizedDot />}
                        activeDot={{ r: 8, fill: 'hsl(var(--primary))' }}
                        animationDuration={1500}
                    />
                </LineChart>
            </ResponsiveContainer>

            {/* Timeline Strip */}
            <div className="mt-2 flex w-full h-2 rounded-full overflow-hidden">
                {data.map((item, idx) => (
                    <div
                        key={idx}
                        className="flex-1 h-full"
                        style={{ backgroundColor: getActionColor(item.action) }}
                        title={`${item.originalTime}: ${item.action}`}
                    />
                ))}
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1 px-1">
                <span>Start</span>
                <span>End</span>
            </div>
        </motion.div>
    );
};
