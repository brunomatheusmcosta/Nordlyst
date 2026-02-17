import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Bell, 
  Moon, 
  Shield, 
  Trash2, 
  LogOut,
  Save,
  Eye,
  EyeOff,
  CheckCircle
} from 'lucide-react';
import { cn } from '../utils/cn';

export const Settings = () => {
  const { user, logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    reminders: true,
    weeklyReport: false,
  });
  const [theme, setTheme] = useState('light');

  const handleSaveProfile = () => {
    if (formData.name && formData.email) {
      updateUser({ name: formData.name, email: formData.email });
      alert('Perfil atualizado com sucesso!');
    }
  };

  const handleSavePassword = () => {
    if (formData.newPassword && formData.newPassword === formData.confirmPassword) {
      alert('Senha alterada com sucesso!');
      setFormData({ ...formData, currentPassword: '', newPassword: '', confirmPassword: '' });
    } else {
      alert('As senhas não coincidem ou estão vazias.');
    }
  };

  const tabs = [
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'notifications', label: 'Notificações', icon: Bell },
    { id: 'appearance', label: 'Aparência', icon: Moon },
    { id: 'security', label: 'Segurança', icon: Shield },
    { id: 'danger', label: 'Zona de Risco', icon: Trash2 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Configurações</h1>
        <p className="text-slate-500">Personalize sua experiência no Nordlyst</p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar */}
        <div className="lg:w-64">
          <div className="rounded-xl border border-light-gray bg-white p-4 shadow-subtle">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                    activeTab === tab.id
                      ? 'bg-arctic-blue text-slate-800'
                      : 'text-slate-600 hover:bg-slate-50'
                  )}
                >
                  <tab.icon className="h-5 w-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* Profile tab */}
          {activeTab === 'profile' && (
            <div className="space-y-8">
              <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-slate-800">Informações Pessoais</h2>
                  <p className="text-sm text-slate-500">Atualize seus dados de perfil</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nome completo
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-light-gray bg-white px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border border-light-gray bg-white px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <button
                    onClick={handleSaveProfile}
                    className="flex items-center gap-2 rounded-lg bg-arctic-blue px-6 py-3 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90"
                  >
                    <Save className="h-4 w-4" />
                    Salvar Alterações
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-arctic-blue flex items-center justify-center">
                    <User className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">{user?.name}</h3>
                    <p className="text-sm text-slate-500">{user?.email}</p>
                    <p className="text-sm text-slate-500">Membro desde Janeiro 2024</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications tab */}
          {activeTab === 'notifications' && (
            <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-800">Preferências de Notificação</h2>
                <p className="text-sm text-slate-500">Controle como e quando você recebe notificações</p>
              </div>

              <div className="space-y-6">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-800">
                        {key === 'email' && 'Notificações por Email'}
                        {key === 'push' && 'Notificações Push'}
                        {key === 'reminders' && 'Lembretes Diários'}
                        {key === 'weeklyReport' && 'Relatório Semanal'}
                      </p>
                      <p className="text-sm text-slate-500">
                        {key === 'email' && 'Receba atualizações importantes por email'}
                        {key === 'push' && 'Notificações no navegador'}
                        {key === 'reminders' && 'Lembretes de tarefas e metas'}
                        {key === 'weeklyReport' && 'Resumo semanal do seu progresso'}
                      </p>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, [key]: !value })}
                      className={cn(
                        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                        value ? 'bg-arctic-blue' : 'bg-slate-200'
                      )}
                    >
                      <span
                        className={cn(
                          'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                          value ? 'translate-x-6' : 'translate-x-1'
                        )}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Appearance tab */}
          {activeTab === 'appearance' && (
            <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-800">Aparência</h2>
                <p className="text-sm text-slate-500">Personalize a aparência do Nordlyst</p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-slate-800 mb-4">Tema</h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <button
                      onClick={() => setTheme('light')}
                      className={cn(
                        'rounded-lg border-2 p-4 text-left transition-colors',
                        theme === 'light'
                          ? 'border-arctic-blue bg-arctic-blue/10'
                          : 'border-light-gray hover:border-slate-300'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-6 w-6 rounded-full border-2 border-slate-800 bg-white" />
                        <div>
                          <p className="font-medium text-slate-800">Claro</p>
                          <p className="text-sm text-slate-500">Tema padrão do Nordlyst</p>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => setTheme('dark')}
                      className={cn(
                        'rounded-lg border-2 p-4 text-left transition-colors',
                        theme === 'dark'
                          ? 'border-arctic-blue bg-arctic-blue/10'
                          : 'border-light-gray hover:border-slate-300'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-6 w-6 rounded-full border-2 border-slate-300 bg-slate-800" />
                        <div>
                          <p className="font-medium text-slate-800">Escuro</p>
                          <p className="text-sm text-slate-500">Em breve disponível</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security tab */}
          {activeTab === 'security' && (
            <div className="space-y-8">
              <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-slate-800">Alterar Senha</h2>
                  <p className="text-sm text-slate-500">Atualize sua senha periodicamente</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Senha Atual
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.currentPassword}
                        onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                        className="w-full rounded-lg border border-light-gray bg-white px-4 py-3 pr-10 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                        placeholder="••••••••"
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nova Senha
                    </label>
                    <input
                      type="password"
                      value={formData.newPassword}
                      onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                      className="w-full rounded-lg border border-light-gray bg-white px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                      placeholder="••••••••"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Confirmar Nova Senha
                    </label>
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="w-full rounded-lg border border-light-gray bg-white px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                      placeholder="••••••••"
                    />
                  </div>

                  <button
                    onClick={handleSavePassword}
                    className="flex items-center gap-2 rounded-lg bg-arctic-blue px-6 py-3 text-sm font-medium text-slate-800 hover:bg-arctic-blue/90"
                  >
                    <CheckCircle className="h-4 w-4" />
                    Alterar Senha
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Danger zone tab */}
          {activeTab === 'danger' && (
            <div className="space-y-8">
              <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-red-800">Zona de Risco</h2>
                  <p className="text-sm text-red-600">
                    Ações nesta seção são irreversíveis. Proceda com cautela.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="rounded-lg border border-red-200 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-800">Excluir Todos os Dados</h3>
                        <p className="text-sm text-slate-500">
                          Remove todas as suas metas, tarefas, hábitos e dados financeiros
                        </p>
                      </div>
                      <button className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                        Excluir Dados
                      </button>
                    </div>
                  </div>

                  <div className="rounded-lg border border-red-200 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-800">Excluir Conta</h3>
                        <p className="text-sm text-slate-500">
                          Remove permanentemente sua conta e todos os dados associados
                        </p>
                      </div>
                      <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
                        Excluir Conta
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-light-gray bg-white p-6 shadow-subtle">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-800">Sair da Conta</h3>
                    <p className="text-sm text-slate-500">
                      Encerre sua sessão atual no Nordlyst
                    </p>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 rounded-lg border border-light-gray bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Sair
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};