import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Bell, ShieldAlert, ArrowRight } from 'lucide-react';
import type { ParsedScheduleItem } from '../types';

interface AlertsPanelProps {
    data: ParsedScheduleItem[];
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ data }) => {
    const upcomingBlocks = useMemo(() => {
        return data.filter(item => item.action === 'BLOCK').slice(0, 3);
    }, [data]);

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6 pb-24">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                <Bell className="w-6 h-6 text-primary" />
                Smart Alerts
            </h2>

            {/* High Priority Alert Card */}
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/30 p-6 rounded-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <ShieldAlert className="w-32 h-32 text-red-500" />
                </div>

                <h3 className="text-xl font-bold text-red-400 mb-2">High Cognitive Load Detected</h3>
                <p className="text-foreground/80 mb-6 max-w-md">
                    Your schedule predicts intense mental strain starting at <strong>11:00 AM</strong>.
                    It is recommended to enter Focus Mode to block distractions.
                </p>

                <button className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all shadow-lg active:scale-95">
                    Enter Focus Mode <ArrowRight className="w-4 h-4" />
                </button>
            </motion.div>

            {/* Upcoming Blocks List */}
            <div className="bg-card/50 backdrop-blur border border-white/5 rounded-2xl p-6">
                <h3 className="font-semibold mb-4 text-muted-foreground uppercase tracking-wider text-xs">Upcoming Focus Blocks</h3>
                <div className="space-y-3">
                    {upcomingBlocks.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-black/20 rounded-lg border border-white/5">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-sm font-bold text-primary">{item.originalTime}</span>
                                <span className="text-sm font-medium">{item.recommendation}</span>
                            </div>
                            <span className="text-xs font-bold text-red-400 border border-red-500/30 px-2 py-1 rounded">BLOCK</span>
                        </div>
                    ))}
                    {upcomingBlocks.length === 0 && (
                        <p className="text-sm text-muted-foreground">No upcoming blocks predicted.</p>
                    )}
                </div>
            </div>
        </div>
    );
};
