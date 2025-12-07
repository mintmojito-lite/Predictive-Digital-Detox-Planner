import React from 'react';
import type { ParsedScheduleItem } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Ban, Clock } from 'lucide-react';

interface RecommendationsProps {
    data: ParsedScheduleItem[];
}

const getActionIcon = (action: string) => {
    switch (action) {
        case 'BLOCK': return <Ban className="w-5 h-5 text-red-500" />;
        case 'PRIORITIZE': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
        case 'DELIVER': return <CheckCircle className="w-5 h-5 text-green-500" />;
        default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
};

const getActionColorDetails = (action: string) => {
    switch (action) {
        case 'BLOCK': return 'border-l-4 border-l-red-500 bg-red-500/5 hover:bg-red-500/10';
        case 'PRIORITIZE': return 'border-l-4 border-l-yellow-500 bg-yellow-500/5 hover:bg-yellow-500/10';
        case 'DELIVER': return 'border-l-4 border-l-green-500 bg-green-500/5 hover:bg-green-500/10';
        default: return 'border-l-4 border-l-gray-500';
    }
};

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
};

export const Recommendations: React.FC<RecommendationsProps> = ({ data }) => {
    return (
        <div className="w-full">
            <h2 className="text-xl font-bold mb-4 sticky top-0 bg-background/80 backdrop-blur-md py-2 z-10">
                Hourly Recommendations
            </h2>
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-20"
            >
                {data.map((entry, idx) => (
                    <motion.div
                        key={idx}
                        variants={item}
                        className={cn(
                            "p-4 rounded-lg border border-border/50 shadow-sm transition-all duration-300",
                            getActionColorDetails(entry.action)
                        )}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-mono font-bold bg-background/50 px-2 py-1 rounded">
                                    {entry.originalTime}
                                </span>
                                {getActionIcon(entry.action)}
                            </div>
                            <span className="text-xs font-bold opacity-70 tracking-wider">
                                CLS: {entry.cls}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                            <span className={cn(
                                "text-xs font-bold px-2 py-0.5 rounded-full border",
                                entry.action === 'BLOCK' ? "border-red-500/30 text-red-500" :
                                    entry.action === 'PRIORITIZE' ? "border-yellow-500/30 text-yellow-500" :
                                        "border-green-500/30 text-green-500"
                            )}>
                                {entry.action}
                            </span>
                        </div>

                        <p className="text-sm text-foreground/80 leading-relaxed">
                            {entry.recommendation}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};
