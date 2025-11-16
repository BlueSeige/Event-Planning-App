import { useState } from 'react';
import { EventOverview } from './components/EventOverview';
import { TaskBoard } from './components/TaskBoard';
import { RSVPManager } from './components/RSVPManager';
import { TimelineView } from './components/TimelineView';
import { Calendar, CheckSquare, Users, Clock } from 'lucide-react';

type View = 'overview' | 'tasks' | 'rsvp' | 'timeline';

export default function App() {
  const [activeView, setActiveView] = useState<View>('overview');

  const navItems = [
    { id: 'overview' as View, label: 'Events', icon: Calendar },
    { id: 'tasks' as View, label: 'Tasks', icon: CheckSquare },
    { id: 'rsvp' as View, label: 'RSVPs', icon: Users },
    { id: 'timeline' as View, label: 'Timeline', icon: Clock },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <h1 className="text-center text-gray-900">Event Planner</h1>
        <p className="text-center text-gray-500 text-sm mt-1">Collaborate & Organize</p>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {activeView === 'overview' && <EventOverview />}
        {activeView === 'tasks' && <TaskBoard />}
        {activeView === 'rsvp' && <RSVPManager />}
        {activeView === 'timeline' && <TimelineView />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 safe-area-bottom">
        <div className="flex justify-around items-center max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'fill-blue-100' : ''}`} />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
