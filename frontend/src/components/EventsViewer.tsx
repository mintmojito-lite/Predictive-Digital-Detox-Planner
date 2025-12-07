import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, BookOpen, Briefcase, Smile, Zap } from 'lucide-react';

interface Event {
    time: string;
    duration: number;
    type: string;
    pre_stress: number;
    post_stress: number;
}

export const EventsViewer: React.FC = () => {
    const [events, setEvents] = useState<Event[]>([]);

    useEffect(() => {
        fetch('/user_data.json')
            .then(res => res.json())
            .then(data => setEvents(data.events || []))
            .catch(err => console.error("Failed to load events", err));
    }, []);

    const getIcon = (type: string) => {
        switch (type.toLowerCase()) {
            case 'exam': return <BookOpen className="w-5 h-5 text-red-500" />;
            case 'meeting': return <Briefcase className="w-5 h-5 text-blue-500" />;
            case 'fun': return <Smile className="w-5 h-5 text-yellow-500" />;
            case 'lecture': return <BookOpen className="w-5 h-5 text-purple-500" />;
            default: return <Calendar className="w-5 h-5 text-gray-500" />;
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto pb-24">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Calendar className="w-6 h-6 text-primary" />
                Scheduled Events
            </h2>

            <div className="space-y-4">
                {events.length === 0 ? (
                    <p className="text-muted-foreground text-center py-10">No events found.</p>
                ) : (
                    events.map((event, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-card/40 backdrop-blur border border-white/5 p-4 rounded-xl flex items-center justify-between"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-secondary/50 rounded-lg">
                                    {getIcon(event.type)}
                                </div>
                                <div>
                                    <h3 className="font-bold capitalize">{event.type}</h3>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Clock className="w-3 h-3" />
                                        <span>{event.time} ({event.duration}h)</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-1">
                                <span className="text-xs uppercase tracking-wider text-muted-foreground">Stress Impact</span>
                                <div className="flex gap-1">
                                    {[...Array(3)].map((_, i) => ( // Arbitrary scale based on pre_stress
                                        <Zap
                                            key={i}
                                            className={`w-3 h-3 ${i < (event.pre_stress || 0) + 1 ? 'text-red-500' : 'text-gray-700'}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl text-sm">
                <p className="flex items-center gap-2 text-blue-400">
                    <Zap className="w-4 h-4" />
                    <strong>Tip:</strong> PDD pre-buffers focus time before high-stress events like exams.
                </p>
            </div>
        </div>
    );
};
