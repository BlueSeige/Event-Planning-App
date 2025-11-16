import { useState } from 'react';
import { UserCheck, UserX, UserPlus, Mail, Filter } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface RSVP {
  id: string;
  name: string;
  email: string;
  eventId: string;
  eventName: string;
  status: 'accepted' | 'declined' | 'pending';
  dietaryRestrictions?: string;
}

export function RSVPManager() {
  const [selectedEvent, setSelectedEvent] = useState<string>('all');
  const [rsvps] = useState<RSVP[]>([
    {
      id: '1',
      name: 'Sarah Miller',
      email: 'sarah.m@company.com',
      eventId: '1',
      eventName: 'Team Building Workshop',
      status: 'accepted',
      dietaryRestrictions: 'Vegetarian',
    },
    {
      id: '2',
      name: 'John Davis',
      email: 'john.d@company.com',
      eventId: '1',
      eventName: 'Team Building Workshop',
      status: 'accepted',
    },
    {
      id: '3',
      name: 'Emily Chen',
      email: 'emily.c@company.com',
      eventId: '1',
      eventName: 'Team Building Workshop',
      status: 'pending',
    },
    {
      id: '4',
      name: 'Michael Roberts',
      email: 'mike.r@company.com',
      eventId: '2',
      eventName: 'Holiday Party',
      status: 'accepted',
    },
    {
      id: '5',
      name: 'Lisa Kim',
      email: 'lisa.k@company.com',
      eventId: '2',
      eventName: 'Holiday Party',
      status: 'declined',
    },
    {
      id: '6',
      name: 'David Park',
      email: 'david.p@company.com',
      eventId: '2',
      eventName: 'Holiday Party',
      status: 'pending',
    },
    {
      id: '7',
      name: 'Anna Wilson',
      email: 'anna.w@company.com',
      eventId: '3',
      eventName: 'Product Launch Event',
      status: 'accepted',
      dietaryRestrictions: 'Gluten-free',
    },
  ]);

  const filteredRSVPs = selectedEvent === 'all'
    ? rsvps
    : rsvps.filter(r => r.eventId === selectedEvent);

  const acceptedRSVPs = filteredRSVPs.filter(r => r.status === 'accepted');
  const declinedRSVPs = filteredRSVPs.filter(r => r.status === 'declined');
  const pendingRSVPs = filteredRSVPs.filter(r => r.status === 'pending');

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const getStatusColor = (status: RSVP['status']) => {
    const colors = {
      accepted: 'bg-green-100 text-green-700',
      declined: 'bg-red-100 text-red-700',
      pending: 'bg-yellow-100 text-yellow-700',
    };
    return colors[status];
  };

  const RSVPCard = ({ rsvp }: { rsvp: RSVP }) => (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <Avatar>
          <AvatarFallback>{getInitials(rsvp.name)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-gray-900 truncate">{rsvp.name}</h3>
              <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                <Mail className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">{rsvp.email}</span>
              </div>
            </div>
            <Badge className={getStatusColor(rsvp.status)}>
              {rsvp.status}
            </Badge>
          </div>
          
          <p className="text-sm text-gray-600 mt-2">{rsvp.eventName}</p>
          
          {rsvp.dietaryRestrictions && (
            <p className="text-sm text-gray-500 mt-1">
              🍽️ {rsvp.dietaryRestrictions}
            </p>
          )}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="p-4 space-y-4">
      {/* Event Filter */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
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

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 text-center">
          <UserCheck className="w-6 h-6 text-green-600 mx-auto mb-1" />
          <p className="text-gray-900">{acceptedRSVPs.length}</p>
          <p className="text-xs text-gray-500">Accepted</p>
        </Card>
        <Card className="p-3 text-center">
          <UserX className="w-6 h-6 text-red-600 mx-auto mb-1" />
          <p className="text-gray-900">{declinedRSVPs.length}</p>
          <p className="text-xs text-gray-500">Declined</p>
        </Card>
        <Card className="p-3 text-center">
          <UserPlus className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
          <p className="text-gray-900">{pendingRSVPs.length}</p>
          <p className="text-xs text-gray-500">Pending</p>
        </Card>
      </div>

      {/* RSVP Lists by Status */}
      <Tabs defaultValue="accepted" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="accepted">
            Accepted ({acceptedRSVPs.length})
          </TabsTrigger>
          <TabsTrigger value="pending">
            Pending ({pendingRSVPs.length})
          </TabsTrigger>
          <TabsTrigger value="declined">
            Declined ({declinedRSVPs.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="accepted" className="space-y-3">
          {acceptedRSVPs.length > 0 ? (
            acceptedRSVPs.map(rsvp => <RSVPCard key={rsvp.id} rsvp={rsvp} />)
          ) : (
            <Card className="p-8 text-center">
              <UserCheck className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500">No accepted RSVPs yet</p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-3">
          {pendingRSVPs.length > 0 ? (
            pendingRSVPs.map(rsvp => <RSVPCard key={rsvp.id} rsvp={rsvp} />)
          ) : (
            <Card className="p-8 text-center">
              <UserPlus className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500">No pending RSVPs</p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="declined" className="space-y-3">
          {declinedRSVPs.length > 0 ? (
            declinedRSVPs.map(rsvp => <RSVPCard key={rsvp.id} rsvp={rsvp} />)
          ) : (
            <Card className="p-8 text-center">
              <UserX className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500">No declined RSVPs</p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
