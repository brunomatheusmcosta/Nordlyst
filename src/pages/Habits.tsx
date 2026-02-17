import { useState } from 'react';
import { Calendar, Plus, Flame, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { cn } from '../utils/cn';

const mockHabits = [
  { id: 1, name: 'Exercícios matinais', frequency: 'daily', streak: 7, completed: true },
  { id: 2, name: 'Leitura diária', frequency: 'daily', streak: 14, completed: true },
  { id: 3, name: 'Meditação', frequency: 'daily', streak: 21, completed: false },
  { id: 4, name: 'Estudo de idiomas', frequency: 'weekly', streak: 4, completed: true },
  { id: 5, name: 'Organizar finanças', frequency: 'weekly', streak: 8, completed: false },
];

const calendarDays = Array.from({ length: 30 }, (_, i) => ({
  date: i + 1,
  completed: Math.random() > 0.5,
}));

export const Habits = () => {
  const [habits, setHabits] = useState(mockHabits);

  const toggleHabit = (id: number) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    ));
  };

  const totalHabits = habits.length;
  const completedToday = habits.filter(h => h.completed).length;
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;
  const longestStreak = Math.max(...habits.map(h => h.streak));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Hábitos</h1>
          <p className="text-slate-500">Construa rotinas consistentes</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-arctic-blue px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90">
          <Plus className="h-4 w-4" />
          Novo Hábito
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Hábitos Ativos</p>
              <p className="text-2xl font-semibold text-slate-800">{totalHabits}</p>
            </div>
            <div className="rounded-lg bg-slate-100 p-3">
              <Calendar className="h-6 w-6 text-slate-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Concluídos Hoje</p>
              <p className="text-2xl font-semibold text-slate-800">{completedToday}/{totalHabits}</p>
            </div>
            <div className="rounded-lg bg-green-100 p-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Taxa de Conclusão</p>
              <p className="text-2xl font-semibold text-slate-800">{completionRate}%</p>
            </div>
            <div className="rounded-lg bg-blue-100 p-3">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Maior Streak</p>
              <p className="text-2xl font-semibold text-slate-800">{longestStreak} dias</p>
            </div>
            <div className="rounded-lg bg-orange-100 p-3">
              <Flame className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-800">Calendário de Hábitos</h2>
          <p className="text-sm text-slate-500">Acompanhe sua consistência mensal</p>
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => (
            <div key={day} className="text-center text-sm font-medium text-slate-500 py-2">
              {day}
            </div>
          ))}
          
          {calendarDays.map((day) => (
            <div
              key={day.date}
              className={cn(
                'aspect-square rounded-lg flex items-center justify-center text-sm font-medium',
                day.completed
                  ? 'bg-arctic-blue text-slate-800'
                  : 'bg-slate-100 text-slate-500'
              )}
            >
              {day.date}
            </div>
          ))}
        </div>
      </div>

      {/* Habits list */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-800">Seus Hábitos</h2>
          <p className="text-sm text-slate-500">Gerencie suas rotinas diárias</p>
        </div>

        <div className="space-y-4">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="flex items-center justify-between rounded-lg border border-light-gray p-4 hover:bg-slate-50"
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleHabit(habit.id)}
                  className="flex-shrink-0"
                >
                  {habit.completed ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : (
                    <div className="h-6 w-6 rounded-full border-2 border-slate-300" />
                  )}
                </button>
                
                <div>
                  <h3 className="font-medium text-slate-800">{habit.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-500">
                      {habit.frequency === 'daily' ? 'Diário' : 'Semanal'}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-orange-600">
                      <Flame className="h-3 w-3" />
                      Streak: {habit.streak} dias
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800">
                    {habit.completed ? 'Concluído' : 'Pendente'}
                  </p>
                  <p className="text-xs text-slate-500">Hoje</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Streak info */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-orange-100 p-4">
            <Flame className="h-8 w-8 text-orange-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Mantenha seu streak!</h3>
            <p className="text-sm text-slate-500">
              Cada dia consecutivo aumenta sua motivação e produtividade. 
              Não quebre a corrente!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};