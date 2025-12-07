import React from 'react';
import { motion } from 'framer-motion';
import { CognitiveLoadChart } from './CognitiveLoadChart';
import type { ParsedScheduleItem } from '../types';
import { Zap, Battery, Activity } from 'lucide-react';

interface DashboardProps {
    data: ParsedScheduleItem[];
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
    // Calculate metrics
    const highFocusHours = data.filter(d => d.action === 'BLOCK' || d.action === 'PRIORITIZE').length;
    const recoveryHours = data.filter(d => d.action === 'DELIVER').length;
    const avgLoad = Math.round(data.reduce((acc, curr) => acc + curr.cls, 0) / data.length);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8 pb-24"
        >
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                    Your Cognitive Rhythm
                </h1>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Real-time analysis of your predicted mental energy and optimal schedule.
                </p>
            </div>

            <CognitiveLoadChart data={data} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCard
                    label="High Focus Hours"
                    value={`${highFocusHours} hrs`}
                    sub="Ideal for deep work"
                    icon={<Zap className="w-5 h-5 text-yellow-500" />}
                    delay={0.1}
                />
                <MetricCard
                    label="Recovery Time"
                    value={`${recoveryHours} hrs`}
                    sub="Recommended for rest"
                    icon={<Battery className="w-5 h-5 text-green-500" />}
                    delay={0.2}
                />
                <MetricCard
                    label="Average Load"
                    value={avgLoad.toString()}
                    sub="Moderate Intensity"
                    icon={<Activity className="w-5 h-5 text-primary" />}
                    delay={0.3}
                />
            </div>
        </motion.div>
    );
};

const MetricCard = ({ label, value, sub, icon, delay }: any) => (
    <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay }}
        className="bg-card/50 backdrop-blur border border-white/5 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all"
    >
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
            {icon}
        </div>
        <p className="text-3xl font-bold tracking-tight">{value}</p>
        <p className="text-xs text-muted-foreground mt-1">{sub}</p>
    </motion.div>
);
