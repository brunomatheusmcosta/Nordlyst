import { useState } from 'react';
import { Target, Plus, Filter, Search, Calendar, CheckCircle, Clock, Edit, Trash2 } from 'lucide-react';
import { cn } from '../utils/cn';

const goalCategories = [
  { id: 'all', name: 'Todas', color: 'bg-slate-100' },
  { id: 'work', name: 'Trabalho', color: 'bg-blue-100' },
  { id: 'study', name: 'Estudo', color: 'bg-green-100' },
  { id: 'health', name: 'Saúde', color: 'bg-red-100' },
  { id: 'finance', name: 'Financeiro', color: 'bg-yellow-100' },
  { id: 'personal', name: 'Pessoal', color: 'bg-purple-100' },
];

const mockGoals = [
  { 
    id: 1, 
    name: 'Aprender React Avançado', 
    description: 'Completar curso de React com TypeScript',
    category: 'study',
    progress: 75,
    dueDate: '2024-03-15',
    type: 'quantitative',
    status: 'active'
  },
  { 
    id: 2, 
    name: 'Economizar R$ 5.000', 
    description: 'Reserva de emergência',
    category: 'finance',
    progress: 40,
    dueDate: '2024-03-30',
    type: 'quantitative',
    status: 'active'
  },
  { 
    id: 3, 
    name: 'Correr 3x por semana', 
    description: 'Manter rotina de exercícios',
    category: 'health',
    progress: 90,
    dueDate: '2024-03-20',
    type: 'checklist',
    status: 'active'
  },
  { 
    id: 4, 
    name: 'Ler 2 livros por mês', 
    description: 'Desenvolver hábito de leitura',
    category: 'personal',
    progress: 50,
    dueDate: '2024-03-25',
    type: 'quantitative',
    status: 'active'
  },
];

export const Goals = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showNewGoalModal, setShowNewGoalModal] = useState(false); // Para uso futuro

  const filteredGoals = selectedCategory === 'all' 
    ? mockGoals 
    : mockGoals.filter(goal => goal.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Metas</h1>
          <p className="text-slate-500">Organize e acompanhe seus objetivos</p>
        </div>
        <button 
          onClick={() => setShowNewGoalModal(true)}
          className="flex items-center gap-2 rounded-lg bg-arctic-blue px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90"
        >
          <Plus className="h-4 w-4" />
          Nova Meta
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-arctic-blue/20 p-3">
              <Target className="h-6 w-6 text-slate-700" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Metas Ativas</p>
              <p className="text-2xl font-semibold text-slate-800">8</p>
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-green-100 p-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Concluídas</p>
              <p className="text-2xl font-semibold text-slate-800">12</p>
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-yellow-100 p-3">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Em Progresso</p>
              <p className="text-2xl font-semibold text-slate-800">68%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and search */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {goalCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  selectedCategory === category.id
                    ? 'bg-arctic-blue text-slate-800'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Search and filter */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar metas..."
                className="w-full rounded-lg border border-light-gray bg-white py-2 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
              />
            </div>
            <button className="flex items-center gap-2 rounded-lg border border-light-gray bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
              <Filter className="h-4 w-4" />
              Filtrar
            </button>
          </div>
        </div>
      </div>

      {/* Goals grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredGoals.map((goal) => (
          <div key={goal.id} className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'rounded-lg p-2',
                  goal.category === 'work' && 'bg-blue-100',
                  goal.category === 'study' && 'bg-green-100',
                  goal.category === 'health' && 'bg-red-100',
                  goal.category === 'finance' && 'bg-yellow-100',
                  goal.category === 'personal' && 'bg-purple-100'
                )}>
                  <Target className="h-5 w-5 text-slate-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{goal.name}</h3>
                  <p className="text-sm text-slate-500">{goal.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1.5 text-slate-400 hover:text-slate-600">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-1.5 text-slate-400 hover:text-red-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-sm text-slate-500 mb-1">
                  <span>Progresso</span>
                  <span>{goal.progress}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div 
                    className="h-full bg-arctic-blue rounded-full transition-all duration-500"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>

              {/* Meta info */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Calendar className="h-4 w-4" />
                    <span>Vence em {new Date(goal.dueDate).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-slate-100 text-xs text-slate-600">
                    {goal.type === 'quantitative' ? 'Quantitativa' : 'Checklist'}
                  </span>
                </div>
                
                <button className="rounded-lg bg-arctic-blue px-4 py-1.5 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90">
                  Atualizar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredGoals.length === 0 && (
        <div className="rounded-xl border border-light-gray bg-white p-12 text-center">
          <div className="mx-auto max-w-md">
            <div className="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Nenhuma meta encontrada</h3>
            <p className="text-slate-500 mb-6">
              {selectedCategory === 'all' 
                ? 'Comece criando sua primeira meta!' 
                : `Nenhuma meta na categoria "${goalCategories.find(c => c.id === selectedCategory)?.name}"`}
            </p>
            <button 
              onClick={() => setShowNewGoalModal(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-arctic-blue px-6 py-3 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90"
            >
              <Plus className="h-4 w-4" />
              Criar Primeira Meta
            </button>
          </div>
        </div>
      )}
    </div>
  );
};