import React from 'react';
import { LayoutDashboard, Clock, Bell, Settings, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

type NavItem = 'dashboard' | 'timeline' | 'alerts' | 'personalize' | 'events';

interface NavbarProps {
    activeTab: NavItem;
    setActiveTab: (tab: NavItem) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
    const items: { id: NavItem; label: string; icon: React.ReactNode }[] = [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
        { id: 'timeline', label: 'Timeline', icon: <Clock className="w-5 h-5" /> },
        { id: 'alerts', label: 'Alerts', icon: <Bell className="w-5 h-5" /> },
        { id: 'personalize', label: 'Personalize', icon: <Settings className="w-5 h-5" /> },
        { id: 'events', label: 'Events', icon: <Calendar className="w-5 h-5" /> },
    ];

    return (
        <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 md:bottom-auto md:top-4 z-50">
            <div className="flex items-center gap-1 p-2 bg-background/60 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
                {items.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                            "relative px-4 py-2 rounded-full flex items-center gap-2 transition-all duration-300",
                            activeTab === item.id
                                ? "text-white"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {activeTab === item.id && (
                            <motion.div
                                layoutId="nav-pill"
                                className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/25"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span className="relative z-10">{item.icon}</span>
                        <span className={cn(
                            "relative z-10 text-sm font-medium hidden md:block",
                            activeTab === item.id ? "block" : "hidden md:block"
                        )}>
                            {item.label}
                        </span>
                    </button>
                ))}
            </div>
        </nav>
    );
};
