import { BarChart3, Download, TrendingUp, Calendar, FileText, PieChart } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const productivityData = [
  { month: 'Jan', productivity: 65 },
  { month: 'Fev', productivity: 80 },
  { month: 'Mar', productivity: 45 },
  { month: 'Abr', productivity: 90 },
  { month: 'Mai', productivity: 70 },
  { month: 'Jun', productivity: 85 },
];

const goalsByCategory = [
  { category: 'Trabalho', completed: 8, total: 12 },
  { category: 'Estudo', completed: 6, total: 8 },
  { category: 'Saúde', completed: 4, total: 5 },
  { category: 'Financeiro', completed: 3, total: 4 },
  { category: 'Pessoal', completed: 5, total: 7 },
];

const monthlyComparison = {
  current: {
    goalsCompleted: 12,
    tasksCompleted: 45,
    habitsStreak: 21,
    savings: 1500,
  },
  previous: {
    goalsCompleted: 8,
    tasksCompleted: 32,
    habitsStreak: 14,
    savings: 900,
  },
};

export const Reports = () => {
  const calculateImprovement = (current: number, previous: number) => {
    if (previous === 0) return 100;
    return ((current - previous) / previous) * 100;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Relatórios</h1>
          <p className="text-slate-500">Analise sua evolução e desempenho</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-light-gray bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">
            <Calendar className="h-4 w-4" />
            Período
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-arctic-blue px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90">
            <Download className="h-4 w-4" />
            Exportar PDF
          </button>
        </div>
      </div>

      {/* Monthly comparison */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Metas Concluídas</p>
              <p className="text-2xl font-semibold text-slate-800">{monthlyComparison.current.goalsCompleted}</p>
              <p className="text-xs text-slate-500">
                <span className={monthlyComparison.current.goalsCompleted >= monthlyComparison.previous.goalsCompleted ? 'text-green-600' : 'text-red-600'}>
                  {calculateImprovement(monthlyComparison.current.goalsCompleted, monthlyComparison.previous.goalsCompleted).toFixed(1)}%
                </span>{' '}
                vs mês anterior
              </p>
            </div>
            <div className="rounded-lg bg-blue-100 p-3">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Tarefas Concluídas</p>
              <p className="text-2xl font-semibold text-slate-800">{monthlyComparison.current.tasksCompleted}</p>
              <p className="text-xs text-slate-500">
                <span className={monthlyComparison.current.tasksCompleted >= monthlyComparison.previous.tasksCompleted ? 'text-green-600' : 'text-red-600'}>
                  {calculateImprovement(monthlyComparison.current.tasksCompleted, monthlyComparison.previous.tasksCompleted).toFixed(1)}%
                </span>{' '}
                vs mês anterior
              </p>
            </div>
            <div className="rounded-lg bg-green-100 p-3">
              <BarChart3 className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Streak de Hábitos</p>
              <p className="text-2xl font-semibold text-slate-800">{monthlyComparison.current.habitsStreak} dias</p>
              <p className="text-xs text-slate-500">
                <span className={monthlyComparison.current.habitsStreak >= monthlyComparison.previous.habitsStreak ? 'text-green-600' : 'text-red-600'}>
                  {calculateImprovement(monthlyComparison.current.habitsStreak, monthlyComparison.previous.habitsStreak).toFixed(1)}%
                </span>{' '}
                vs mês anterior
              </p>
            </div>
            <div className="rounded-lg bg-orange-100 p-3">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Economias</p>
              <p className="text-2xl font-semibold text-slate-800">R$ {monthlyComparison.current.savings.toLocaleString('pt-BR')}</p>
              <p className="text-xs text-slate-500">
                <span className={monthlyComparison.current.savings >= monthlyComparison.previous.savings ? 'text-green-600' : 'text-red-600'}>
                  {calculateImprovement(monthlyComparison.current.savings, monthlyComparison.previous.savings).toFixed(1)}%
                </span>{' '}
                vs mês anterior
              </p>
            </div>
            <div className="rounded-lg bg-purple-100 p-3">
              <PieChart className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Productivity chart */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-800">Evolução da Produtividade</h2>
          <p className="text-sm text-slate-500">Desempenho nos últimos 6 meses</p>
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={productivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #D9D9D9',
                  borderRadius: '8px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                }}
                formatter={(value) => [`${value}%`, 'Produtividade']}
              />
              <Line 
                type="monotone" 
                dataKey="productivity" 
                stroke="#DFF7FF" 
                strokeWidth={3}
                dot={{ fill: '#DFF7FF', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Goals by category */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-800">Metas por Categoria</h2>
          <p className="text-sm text-slate-500">Progresso em diferentes áreas da vida</p>
        </div>

        <div className="space-y-6">
          {goalsByCategory.map((item) => {
            const completionRate = (item.completed / item.total) * 100;
            
            return (
              <div key={item.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-800">{item.category}</span>
                  <span className="text-sm text-slate-500">
                    {item.completed}/{item.total} ({completionRate.toFixed(0)}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div 
                    className="h-full bg-arctic-blue rounded-full transition-all duration-500"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export options */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Exportar Relatórios</h2>
            <p className="text-sm text-slate-500">Baixe seus dados para análise externa</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button className="flex items-center justify-between rounded-lg border border-light-gray bg-white p-4 hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-arctic-blue p-2">
                <FileText className="h-5 w-5 text-slate-700" />
              </div>
              <div>
                <p className="font-medium text-slate-800">Relatório Completo</p>
                <p className="text-sm text-slate-500">PDF com todos os dados</p>
              </div>
            </div>
            <Download className="h-5 w-5 text-slate-400" />
          </button>
          
          <button className="flex items-center justify-between rounded-lg border border-light-gray bg-white p-4 hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-arctic-blue p-2">
                <BarChart3 className="h-5 w-5 text-slate-700" />
              </div>
              <div>
                <p className="font-medium text-slate-800">Dados Brutos</p>
                <p className="text-sm text-slate-500">CSV para análise</p>
              </div>
            </div>
            <Download className="h-5 w-5 text-slate-400" />
          </button>
        </div>
      </div>
    </div>
  );
};