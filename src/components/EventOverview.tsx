import { useState } from 'react';
import { Plus, Calendar, MapPin, Users, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  attendees: number;
  status: 'upcoming' | 'in-progress' | 'completed';
  color: string;
}

export function EventOverview() {
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Team Building Workshop',
      date: '2025-11-20',
      location: 'Conference Room A',
      attendees: 24,
      status: 'upcoming',
      color: 'bg-blue-500',
    },
    {
      id: '2',
      title: 'Holiday Party',
      date: '2025-12-15',
      location: 'Grand Hotel Ballroom',
      attendees: 150,
      status: 'upcoming',
      color: 'bg-purple-500',
    },
    {
      id: '3',
      title: 'Product Launch Event',
      date: '2025-11-25',
      location: 'Innovation Hub',
      attendees: 85,
      status: 'in-progress',
      color: 'bg-green-500',
    },
  ]);

  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    location: '',
  });

  const addEvent = () => {
    if (newEvent.title && newEvent.date) {
      const event: Event = {
        id: Date.now().toString(),
        title: newEvent.title,
        date: newEvent.date,
        location: newEvent.location,
        attendees: 0,
        status: 'upcoming',
        color: 'bg-indigo-500',
      };
      setEvents([...events, event]);
      setNewEvent({ title: '', date: '', location: '' });
    }
  };

  const getStatusBadge = (status: Event['status']) => {
    const variants = {
      upcoming: 'default',
      'in-progress': 'secondary',
      completed: 'outline',
    } as const;
    return variants[status];
  };

  return (
    <div className="p-4 space-y-4">
      {/* Create Event Button */}
      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full">
            <Plus className="w-5 h-5 mr-2" />
            Create New Event
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-sm mx-4">
          <DialogHeader>
            <DialogTitle>Create New Event</DialogTitle>
            <DialogDescription>
              Add a new event to your calendar and start planning.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="title">Event Title</Label>
              <Input
                id="title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                placeholder="Enter event title"
              />
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                placeholder="Enter location"
              />
            </div>
            <Button onClick={addEvent} className="w-full">
              Create Event
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Events List */}
      <div className="space-y-3">
        {events.map((event) => (
          <Card key={event.id} className="p-4">
            <div className="flex gap-3">
              <div className={`w-1 rounded-full ${event.color}`} />
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="text-gray-900">{event.title}</h3>
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Calendar className="w-4 h-4" />
                    {new Date(event.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </div>
                  
                  {event.location && (
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <MapPin className="w-4 h-4" />
                      {event.location}
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Users className="w-4 h-4" />
                    {event.attendees} attendees
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant={getStatusBadge(event.status)}>
                    {event.status.replace('-', ' ')}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}