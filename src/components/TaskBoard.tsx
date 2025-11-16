import { useState } from 'react';
import { Plus, User, Calendar, Flag } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Task {
  id: string;
  title: string;
  eventId: string;
  eventName: string;
  assignedTo: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
}

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Book catering service',
      eventId: '1',
      eventName: 'Team Building Workshop',
      assignedTo: 'Sarah M.',
      dueDate: '2025-11-18',
      priority: 'high',
      completed: false,
    },
    {
      id: '2',
      title: 'Send invitations',
      eventId: '2',
      eventName: 'Holiday Party',
      assignedTo: 'John D.',
      dueDate: '2025-11-20',
      priority: 'medium',
      completed: true,
    },
    {
      id: '3',
      title: 'Prepare presentation materials',
      eventId: '3',
      eventName: 'Product Launch Event',
      assignedTo: 'Mike R.',
      dueDate: '2025-11-22',
      priority: 'high',
      completed: false,
    },
    {
      id: '4',
      title: 'Setup AV equipment',
      eventId: '1',
      eventName: 'Team Building Workshop',
      assignedTo: 'Lisa K.',
      dueDate: '2025-11-19',
      priority: 'medium',
      completed: false,
    },
  ]);

  const [newTask, setNewTask] = useState({
    title: '',
    assignedTo: '',
    dueDate: '',
    priority: 'medium' as Task['priority'],
  });

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.title) {
      const task: Task = {
        id: Date.now().toString(),
        title: newTask.title,
        eventId: '1',
        eventName: 'Team Building Workshop',
        assignedTo: newTask.assignedTo,
        dueDate: newTask.dueDate,
        priority: newTask.priority,
        completed: false,
      };
      setTasks([...tasks, task]);
      setNewTask({ title: '', assignedTo: '', dueDate: '', priority: 'medium' });
    }
  };

  const getPriorityColor = (priority: Task['priority']) => {
    const colors = {
      low: 'text-green-600 bg-green-50',
      medium: 'text-yellow-600 bg-yellow-50',
      high: 'text-red-600 bg-red-50',
    };
    return colors[priority];
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="p-4 space-y-4">
      {/* Add Task Button */}
      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full">
            <Plus className="w-5 h-5 mr-2" />
            Add New Task
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-sm mx-4">
          <DialogHeader>
            <DialogTitle>Add New Task</DialogTitle>
            <DialogDescription>
              Create a new task and assign it to a team member.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="task-title">Task Title</Label>
              <Input
                id="task-title"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task description"
              />
            </div>
            <div>
              <Label htmlFor="assigned">Assign To</Label>
              <Input
                id="assigned"
                value={newTask.assignedTo}
                onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                placeholder="Team member name"
              />
            </div>
            <div>
              <Label htmlFor="due-date">Due Date</Label>
              <Input
                id="due-date"
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={newTask.priority}
                onValueChange={(value) => setNewTask({ ...newTask, priority: value as Task['priority'] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={addTask} className="w-full">
              Add Task
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Progress Summary */}
      <Card className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Tasks Completed</p>
            <p className="text-gray-900">{completedTasks.length} of {tasks.length}</p>
          </div>
          <div className="text-right">
            <div className="w-16 h-16 rounded-full border-4 border-blue-500 flex items-center justify-center bg-white">
              <span className="text-blue-600">
                {Math.round((completedTasks.length / tasks.length) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Active Tasks */}
      <div className="space-y-3">
        <h2 className="text-gray-900">Active Tasks</h2>
        {activeTasks.map((task) => (
          <Card key={task.id} className="p-4">
            <div className="flex gap-3">
              <Checkbox
                checked={task.completed}
                onCheckedChange={() => toggleTask(task.id)}
                className="mt-1"
              />
              <div className="flex-1 space-y-2">
                <h3 className="text-gray-900">{task.title}</h3>
                
                <p className="text-sm text-gray-500">{task.eventName}</p>
                
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className={getPriorityColor(task.priority)}>
                    <Flag className="w-3 h-3 mr-1" />
                    {task.priority}
                  </Badge>
                  
                  {task.dueDate && (
                    <Badge variant="outline" className="text-gray-600">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(task.dueDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Badge>
                  )}
                </div>

                {task.assignedTo && (
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="text-xs">
                        {getInitials(task.assignedTo)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-gray-600">{task.assignedTo}</span>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-gray-900">Completed</h2>
          {completedTasks.map((task) => (
            <Card key={task.id} className="p-4 bg-gray-50">
              <div className="flex gap-3">
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                  className="mt-1"
                />
                <div className="flex-1 space-y-1 opacity-60">
                  <h3 className="text-gray-900 line-through">{task.title}</h3>
                  <p className="text-sm text-gray-500">{task.eventName}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}