import { useAuth } from '../contexts/AuthContext';
import { 
  Target, 
  CheckCircle, 
  TrendingUp, 
  Calendar,
  Award,
  BarChart3,
  Plus,
  ChevronRight
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weeklyProgressData = [
  { day: 'Seg', progress: 65 },
  { day: 'Ter', progress: 80 },
  { day: 'Qua', progress: 45 },
  { day: 'Qui', progress: 90 },
  { day: 'Sex', progress: 70 },
  { day: 'Sáb', progress: 85 },
  { day: 'Dom', progress: 60 },
];

const habitsData = [
  { day: 'Seg', completed: 3 },
  { day: 'Ter', completed: 4 },
  { day: 'Qua', completed: 2 },
  { day: 'Qui', completed: 5 },
  { day: 'Sex', completed: 4 },
  { day: 'Sáb', completed: 3 },
  { day: 'Dom', completed: 4 },
];

const recentGoals = [
  { id: 1, name: 'Aprender React Avançado', progress: 75, category: 'Estudo', dueDate: '15/03' },
  { id: 2, name: 'Economizar R$ 5.000', progress: 40, category: 'Financeiro', dueDate: '30/03' },
  { id: 3, name: 'Correr 3x por semana', progress: 90, category: 'Saúde', dueDate: '20/03' },
  { id: 4, name: 'Ler 2 livros', progress: 50, category: 'Pessoal', dueDate: '25/03' },
];

const stats = [
  { label: 'Metas Ativas', value: '8', icon: Target, color: 'text-arctic-blue' },
  { label: 'Concluídas', value: '12', icon: CheckCircle, color: 'text-green-500' },
  { label: 'Progresso Geral', value: '68%', icon: TrendingUp, color: 'text-blue-500' },
  { label: 'Streak Atual', value: '7 dias', icon: Calendar, color: 'text-purple-500' },
];

export const Dashboard = () => {
  const { user } = useAuth();

  const calculateXPProgress = () => {
    if (!user) return 0;
    const xpForNextLevel = user.level * 100;
    return (user.xp / xpForNextLevel) * 100;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Dashboard</h1>
        <p className="text-slate-500">Bem-vindo de volta, {user?.name}</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-800">{stat.value}</p>
              </div>
              <div className={`rounded-lg bg-slate-50 p-3 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Level progress */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Seu Progresso</h2>
            <p className="text-sm text-slate-500">Nível {user?.level} • {user?.xp} XP</p>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <Award className="h-5 w-5" />
            <span className="text-sm">Próximo nível em {user ? user.level * 100 - user.xp : 0} XP</span>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
            <div 
              className="h-full bg-arctic-blue rounded-full transition-all duration-500"
              style={{ width: `${calculateXPProgress()}%` }}
            />
          </div>
          
          <div className="flex justify-between text-sm text-slate-500">
            <span>Nível {user?.level}</span>
            <span>Nível {user ? user.level + 1 : 1}</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Weekly progress */}
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Progresso Semanal</h2>
              <p className="text-sm text-slate-500">Desempenho nos últimos 7 dias</p>
            </div>
            <BarChart3 className="h-5 w-5 text-slate-400" />
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyProgressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '1px solid #D9D9D9',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="progress" 
                  stroke="#DFF7FF" 
                  strokeWidth={3}
                  dot={{ fill: '#DFF7FF', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Habits completion */}
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Hábitos Cumpridos</h2>
              <p className="text-sm text-slate-500">Consistência diária</p>
            </div>
            <Calendar className="h-5 w-5 text-slate-400" />
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={habitsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '1px solid #D9D9D9',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}
                />
                <Bar 
                  dataKey="completed" 
                  fill="#DFF7FF" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent goals */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Metas Recentes</h2>
            <p className="text-sm text-slate-500">Continue seu progresso</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-arctic-blue px-4 py-2 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90">
            <Plus className="h-4 w-4" />
            Nova Meta
          </button>
        </div>

        <div className="space-y-4">
          {recentGoals.map((goal) => (
            <div key={goal.id} className="flex items-center justify-between rounded-lg border border-light-gray p-4 hover:bg-slate-50">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-arctic-blue/20 flex items-center justify-center">
                    <Target className="h-5 w-5 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-800">{goal.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-500">{goal.category}</span>
                      <span className="text-xs text-slate-500">•</span>
                      <span className="text-xs text-slate-500">Vence em {goal.dueDate}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-32">
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>{goal.progress}%</span>
                    <span>Progresso</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div 
                      className="h-full bg-arctic-blue rounded-full"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                </div>
                
                <button className="p-2 text-slate-400 hover:text-slate-600">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};