import { useState } from 'react';
import { TrendingUp, TrendingDown, Plus, Filter, PieChart, DollarSign, Calendar } from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '../utils/cn';

const expenseData = [
  { name: 'Moradia', value: 1500, color: '#3B82F6' },
  { name: 'Alimentação', value: 800, color: '#10B981' },
  { name: 'Transporte', value: 400, color: '#F59E0B' },
  { name: 'Lazer', value: 300, color: '#8B5CF6' },
  { name: 'Educação', value: 200, color: '#EC4899' },
];

const recentTransactions = [
  { id: 1, description: 'Salário', amount: 3500, type: 'income', date: '15/03', category: 'Renda' },
  { id: 2, description: 'Aluguel', amount: 1200, type: 'expense', date: '10/03', category: 'Moradia' },
  { id: 3, description: 'Supermercado', amount: 450, type: 'expense', date: '08/03', category: 'Alimentação' },
  { id: 4, description: 'Transporte', amount: 200, type: 'expense', date: '05/03', category: 'Transporte' },
  { id: 5, description: 'Freelance', amount: 800, type: 'income', date: '01/03', category: 'Renda' },
];

export const Finance = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  
  const totalIncome = recentTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = recentTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = totalIncome - totalExpenses;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Financeiro</h1>
          <p className="text-slate-500">Controle suas finanças com simplicidade</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 rounded-lg bg-arctic-blue px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90"
        >
          <Plus className="h-4 w-4" />
          Nova Transação
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Receitas</p>
              <p className="text-2xl font-semibold text-green-600">R$ {totalIncome.toLocaleString('pt-BR')}</p>
            </div>
            <div className="rounded-lg bg-green-100 p-3">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Despesas</p>
              <p className="text-2xl font-semibold text-red-600">R$ {totalExpenses.toLocaleString('pt-BR')}</p>
            </div>
            <div className="rounded-lg bg-red-100 p-3">
              <TrendingDown className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Saldo</p>
              <p className={cn(
                'text-2xl font-semibold',
                balance >= 0 ? 'text-green-600' : 'text-red-600'
              )}>
                R$ {balance.toLocaleString('pt-BR')}
              </p>
            </div>
            <div className="rounded-lg bg-arctic-blue p-3">
              <DollarSign className="h-6 w-6 text-slate-700" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts and transactions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Expense chart */}
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-800">Distribuição de Gastos</h2>
            <p className="text-sm text-slate-500">Por categoria este mês</p>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`R$ ${value}`, 'Valor']}
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '1px solid #D9D9D9',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6 space-y-3">
            {expenseData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-slate-700">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-slate-800">
                  R$ {item.value.toLocaleString('pt-BR')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent transactions */}
        <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Transações Recentes</h2>
              <p className="text-sm text-slate-500">Últimas movimentações</p>
            </div>
            <button className="flex items-center gap-2 rounded-lg border border-light-gray bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
              <Filter className="h-4 w-4" />
              Filtrar
            </button>
          </div>

          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-lg border border-light-gray p-4 hover:bg-slate-50"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'rounded-lg p-2',
                    transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                  )}>
                    {transaction.type === 'income' ? (
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-slate-800">{transaction.description}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-500">{transaction.category}</span>
                      <span className="text-xs text-slate-500">•</span>
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="h-3 w-3" />
                        {transaction.date}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className={cn(
                    'font-semibold',
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  )}>
                    {transaction.type === 'income' ? '+' : '-'} R$ {transaction.amount.toLocaleString('pt-BR')}
                  </p>
                  <p className="text-xs text-slate-500">
                    {transaction.type === 'income' ? 'Receita' : 'Despesa'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Financial tips */}
      <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-arctic-blue p-4">
            <PieChart className="h-8 w-8 text-slate-700" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Dica Financeira</h3>
            <p className="text-sm text-slate-500">
              Tente manter pelo menos 20% da sua renda como reserva de emergência. 
              Planeje seus gastos com antecedência para evitar surpresas no final do mês.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};