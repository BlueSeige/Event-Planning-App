import { useState } from 'react';
import { Calendar, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface TimelineItem {
  id: string;
  title: string;
  eventId: string;
  eventName: string;
  date: string;
  type: 'task' | 'milestone' | 'deadline';
  status: 'completed' | 'upcoming' | 'overdue';
  assignee?: string;
}

export function TimelineView() {
  const [selectedEvent, setSelectedEvent] = useState<string>('all');
  const [timelineItems] = useState<TimelineItem[]>([
    {
      id: '1',
      title: 'Send initial invitations',
      eventId: '1',
      eventName: 'Team Building Workshop',
      date: '2025-11-10',
      type: 'task',
      status: 'completed',
      assignee: 'John D.',
    },
    {
      id: '2',
      title: 'Venue booking deadline',
      eventId: '2',
      eventName: 'Holiday Party',
      date: '2025-11-18',
      type: 'deadline',
      status: 'upcoming',
    },
    {
      id: '3',
      title: 'Catering confirmation',
      eventId: '1',
      eventName: 'Team Building Workshop',
      date: '2025-11-19',
      type: 'task',
      status: 'upcoming',
      assignee: 'Sarah M.',
    },
    {
      id: '4',
      title: 'Team Building Workshop',
      eventId: '1',
      eventName: 'Team Building Workshop',
      date: '2025-11-20',
      type: 'milestone',
      status: 'upcoming',
    },
    {
      id: '5',
      title: 'Final headcount needed',
      eventId: '2',
      eventName: 'Holiday Party',
      date: '2025-11-22',
      type: 'deadline',
      status: 'upcoming',
    },
    {
      id: '6',
      title: 'Product Launch Event',
      eventId: '3',
      eventName: 'Product Launch Event',
      date: '2025-11-25',
      type: 'milestone',
      status: 'upcoming',
    },
    {
      id: '7',
      title: 'Entertainment booking',
      eventId: '2',
      eventName: 'Holiday Party',
      date: '2025-12-01',
      type: 'task',
      status: 'upcoming',
      assignee: 'Mike R.',
    },
    {
      id: '8',
      title: 'Holiday Party',
      eventId: '2',
      eventName: 'Holiday Party',
      date: '2025-12-15',
      type: 'milestone',
      status: 'upcoming',
    },
  ]);

  const filteredItems = selectedEvent === 'all'
    ? timelineItems
    : timelineItems.filter(item => item.eventId === selectedEvent);

  const sortedItems = [...filteredItems].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const getStatusIcon = (item: TimelineItem) => {
    if (item.status === 'completed') {
      return <CheckCircle2 className="w-5 h-5 text-green-600" />;
    }
    if (item.type === 'milestone') {
      return <div className="w-5 h-5 rounded-full bg-blue-600 border-2 border-blue-200" />;
    }
    if (item.type === 'deadline') {
      return <AlertCircle className="w-5 h-5 text-orange-600" />;
    }
    return <Circle className="w-5 h-5 text-gray-400" />;
  };

  const getTypeColor = (type: TimelineItem['type']) => {
    const colors = {
      task: 'bg-gray-100 text-gray-700',
      milestone: 'bg-blue-100 text-blue-700',
      deadline: 'bg-orange-100 text-orange-700',
    };
    return colors[type];
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const itemDate = new Date(dateStr);
    itemDate.setHours(0, 0, 0, 0);
    
    const diffDays = Math.ceil((itemDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    let relativeText = '';
    if (diffDays === 0) relativeText = 'Today';
    else if (diffDays === 1) relativeText = 'Tomorrow';
    else if (diffDays > 1 && diffDays < 7) relativeText = `In ${diffDays} days`;
    else if (diffDays < 0) relativeText = `${Math.abs(diffDays)} days ago`;
    
    return {
      full: date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      relative: relativeText,
    };
  };

  // Group by month
  const itemsByMonth = sortedItems.reduce((acc, item) => {
    const monthKey = new Date(item.date).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
    if (!acc[monthKey]) {
      acc[monthKey] = [];
    }
    acc[monthKey].push(item);
    return acc;
  }, {} as Record<string, TimelineItem[]>);

  return (
    <div className="p-4 space-y-4">
      {/* Event Filter */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-gray-500" />
          <Select value={selectedEvent} onValueChange={setSelectedEvent}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Filter by event" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Events</SelectItem>
              <SelectItem value="1">Team Building Workshop</SelectItem>
              <SelectItem value="2">Holiday Party</SelectItem>
              <SelectItem value="3">Product Launch Event</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Timeline */}
      <div className="space-y-6">
        {Object.entries(itemsByMonth).map(([month, items]) => (
          <div key={month} className="space-y-3">
            <h2 className="text-gray-900 sticky top-0 bg-gray-50 py-2">{month}</h2>
            
            <div className="space-y-4 relative">
              {/* Vertical line */}
              <div className="absolute left-[10px] top-0 bottom-0 w-0.5 bg-gray-200" />
              
              {items.map((item, index) => {
                const dateInfo = formatDate(item.date);
                return (
                  <div key={item.id} className="relative pl-8">
                    {/* Icon */}
                    <div className="absolute left-0 top-1 bg-gray-50">
                      {getStatusIcon(item)}
                    </div>
                    
                    <Card className={`p-4 ${item.status === 'completed' ? 'opacity-60' : ''}`}>
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className={`text-gray-900 ${item.status === 'completed' ? 'line-through' : ''}`}>
                            {item.title}
                          </h3>
                          <Badge variant="outline" className={getTypeColor(item.type)}>
                            {item.type}
                          </Badge>
                        </div>
                        
                        <p className="text-sm text-gray-500">{item.eventName}</p>
                        
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600">
                            {dateInfo.full}
                            {dateInfo.relative && (
                              <span className="text-gray-400 ml-2">• {dateInfo.relative}</span>
                            )}
                          </p>
                          
                          {item.assignee && (
                            <p className="text-sm text-gray-500">
                              👤 {item.assignee}
                            </p>
                          )}
                        </div>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
