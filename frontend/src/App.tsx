import { useState, useEffect } from 'react';
import { parseScheduleData } from './utils/dataParser';
import type { ScheduleData, ParsedScheduleItem } from './types';
import { Dashboard } from './components/Dashboard';
import { Recommendations } from './components/Recommendations';
import { Navbar } from './components/Navbar';
import { AlertsPanel } from './components/AlertsPanel';
import { Personalization } from './components/Personalization';
import { EventsViewer } from './components/EventsViewer';
import { RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type NavItem = 'dashboard' | 'timeline' | 'alerts' | 'personalize' | 'events';

function App() {
  const [data, setData] = useState<ParsedScheduleItem[]>([]);
  const [activeTab, setActiveTab] = useState<NavItem>('dashboard');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/schedule.json');
      const jsonData = await res.json() as ScheduleData;
      setData(parseScheduleData(jsonData));
    } catch (error) {
      console.error("Failed to fetch schedule", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 pb-20 md:pb-0">

      {/* Top Bar for Refresh */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={fetchData}
          className="p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
          title="Refresh Data"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="container max-w-screen-2xl mx-auto p-4 md:p-8 pt-20 md:pt-24">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <Dashboard key="dashboard" data={data} />
          )}

          {activeTab === 'timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Recommendations data={data} />
            </motion.div>
          )}

          {activeTab === 'alerts' && (
            <motion.div
              key="alerts"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <AlertsPanel data={data} />
            </motion.div>
          )}

          {activeTab === 'personalize' && (
            <motion.div
              key="personalize"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Personalization
                toggleDarkMode={() => document.documentElement.classList.toggle('dark')}
                isDarkMode={document.documentElement.classList.contains('dark')}
              />
            </motion.div>
          )}

          {activeTab === 'events' && (
            <motion.div
              key="events"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <EventsViewer />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
