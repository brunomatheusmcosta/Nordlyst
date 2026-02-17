import { useState } from 'react';
import { CheckSquare, Plus, Filter, Calendar, Clock, CheckCircle, Circle, AlertCircle } from 'lucide-react';
import { cn } from '../utils/cn';

const priorityColors = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

const mockTasks = [
  { id: 1, title: 'Revisar relatório mensal', completed: true, priority: 'high' as const, time: '09:00' },
  { id: 2, title: 'Reunião com equipe', completed: false, priority: 'medium' as const, time: '10:30' },
  { id: 3, title: 'Enviar proposta para cliente', completed: false, priority: 'high' as const, time: '14:00' },
  { id: 4, title: 'Estudar React Hooks', completed: true, priority: 'low' as const, time: '16:00' },
  { id: 5, title: 'Fazer exercícios físicos', completed: false, priority: 'medium' as const, time: '18:00' },
  { id: 6, title: 'Planejar semana seguinte', completed: false, priority: 'low' as const, time: '20:00' },
];

export const DailyTasks = () => {
  const [tasks, setTasks] = useState(mockTasks);
  const [newTask, setNewTask] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<'all' | 'low' | 'medium' | 'high'>('all');

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    
    const newTaskObj = {
      id: tasks.length + 1,
      title: newTask,
      completed: false,
      priority: 'medium' as const,
      time: '--:--'
    };
    
    setTasks([...tasks, newTaskObj]);
    setNewTask('');
  };

  const filteredTasks = selectedPriority === 'all' 
    ? tasks 
    : tasks.filter(task => task.priority === selectedPriority);

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Tarefas Diárias</h1>
          <p className="text-slate-500">Organize seu dia com clareza</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-slate-500">Conclusão</p>
            <p className="text-2xl font-semibold text-slate-800">{completionRate}%</p>
          </div>
          <div className="h-12 w-12 rounded-full bg-arctic-blue flex items-center justify-center">
            <CheckSquare className="h-6 w-6 text-slate-700" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total</p>
              <p className="text-2xl font-semibold text-slate-800">{totalTasks}</p>
            </div>
            <div className="rounded-lg bg-slate-100 p-3">
              <CheckSquare className="h-6 w-6 text-slate-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Concluídas</p>
              <p className="text-2xl font-semibold text-slate-800">{completedTasks}</p>
            </div>
            <div className="rounded-lg bg-green-100 p-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Pendentes</p>
              <p className="text-2xl font-semibold text-slate-800">{totalTasks - completedTasks}</p>
            </div>
            <div className="rounded-lg bg-yellow-100 p-3">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Add task */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              placeholder="O que precisa fazer hoje?"
              className="w-full rounded-lg border border-light-gray bg-white px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
            />
          </div>
          <div className="flex items-center gap-3">
            <select className="rounded-lg border border-light-gray bg-white px-4 py-3 text-sm text-slate-800 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20">
              <option value="medium">Prioridade Média</option>
              <option value="high">Alta Prioridade</option>
              <option value="low">Baixa Prioridade</option>
            </select>
            <button
              onClick={addTask}
              className="flex items-center gap-2 rounded-lg bg-arctic-blue px-6 py-3 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90"
            >
              <Plus className="h-4 w-4" />
              Adicionar
            </button>
          </div>
        </div>
      </div>

      {/* Priority filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedPriority('all')}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-medium transition-colors',
            selectedPriority === 'all'
              ? 'bg-arctic-blue text-slate-800'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          )}
        >
          Todas
        </button>
        <button
          onClick={() => setSelectedPriority('high')}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-medium transition-colors',
            selectedPriority === 'high'
              ? 'bg-red-100 text-red-700'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          )}
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            Alta Prioridade
          </span>
        </button>
        <button
          onClick={() => setSelectedPriority('medium')}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-medium transition-colors',
            selectedPriority === 'medium'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          )}
        >
          Média Prioridade
        </button>
        <button
          onClick={() => setSelectedPriority('low')}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-medium transition-colors',
            selectedPriority === 'low'
              ? 'bg-green-100 text-green-700'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          )}
        >
          Baixa Prioridade
        </button>
      </div>

      {/* Tasks list */}
      <div className="rounded-xl border border-light-gray bg-white shadow-subtle overflow-hidden">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-4 border-b border-light-gray p-6 last:border-b-0 hover:bg-slate-50"
          >
            <button
              onClick={() => toggleTask(task.id)}
              className="flex-shrink-0"
            >
              {task.completed ? (
                <CheckCircle className="h-6 w-6 text-green-500" />
              ) : (
                <Circle className="h-6 w-6 text-slate-300" />
              )}
            </button>
            
            <div className="flex-1">
              <p className={cn(
                'font-medium',
                task.completed ? 'text-slate-400 line-through' : 'text-slate-800'
              )}>
                {task.title}
              </p>
              <div className="flex items-center gap-4 mt-1">
                <span className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  priorityColors[task.priority]
                )}>
                  {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Média' : 'Baixa'}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Clock className="h-4 w-4" />
                  {task.time}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-400 hover:text-slate-600">
                <Calendar className="h-5 w-5" />
              </button>
              <button className="p-2 text-slate-400 hover:text-red-500">
                <Filter className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredTasks.length === 0 && (
        <div className="rounded-xl border border-light-gray bg-white p-12 text-center">
          <div className="mx-auto max-w-md">
            <div className="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <CheckSquare className="h-6 w-6 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Nenhuma tarefa encontrada</h3>
            <p className="text-slate-500">
              {selectedPriority === 'all' 
                ? 'Comece adicionando suas primeiras tarefas!' 
                : `Nenhuma tarefa com prioridade ${selectedPriority === 'high' ? 'alta' : selectedPriority === 'medium' ? 'média' : 'baixa'}`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};