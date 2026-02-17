import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  LayoutDashboard, 
  Target, 
  CheckSquare, 
  Calendar,
  TrendingUp,
  BarChart3,
  Settings,
  Menu,
  X,
  LogOut,
  User
} from 'lucide-react';
import { cn } from '../utils/cn';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Metas', href: '/goals', icon: Target },
  { name: 'Tarefas Diárias', href: '/daily-tasks', icon: CheckSquare },
  { name: 'Hábitos', href: '/habits', icon: Calendar },
  { name: 'Financeiro', href: '/finance', icon: TrendingUp },
  { name: 'Relatórios', href: '/reports', icon: BarChart3 },
  { name: 'Configurações', href: '/settings', icon: Settings },
];

export const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();

  const calculateXPProgress = () => {
    if (!user) return 0;
    const xpForNextLevel = user.level * 100;
    return (user.xp / xpForNextLevel) * 100;
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/20" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-arctic-blue flex items-center justify-center">
                <span className="text-lg font-semibold text-slate-800">N</span>
              </div>
              <span className="text-xl font-semibold text-slate-800">Nordlyst</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="p-2">
              <X className="h-5 w-5 text-slate-500" />
            </button>
          </div>
          
          <nav className="space-y-2">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-arctic-blue text-slate-800'
                      : 'text-slate-600 hover:bg-slate-50'
                  )
                }
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-light-gray bg-white px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-arctic-blue flex items-center justify-center">
              <span className="text-lg font-semibold text-slate-800">N</span>
            </div>
            <span className="text-xl font-semibold text-slate-800">Nordlyst</span>
          </div>
          
          <nav className="flex flex-1 flex-col">
            <ul className="flex flex-1 flex-col gap-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-arctic-blue text-slate-800'
                          : 'text-slate-600 hover:bg-slate-50'
                      )
                    }
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
            
            {/* User profile */}
            {user && (
              <div className="mt-auto pt-8 border-t border-light-gray">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-arctic-blue flex items-center justify-center">
                    <User className="h-5 w-5 text-slate-700" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{user.name}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">Nível {user.level}</span>
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-arctic-blue rounded-full"
                          style={{ width: `${calculateXPProgress()}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={logout}
                    className="p-2 text-slate-500 hover:text-slate-700 transition-colors"
                    title="Sair"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64 flex-1">
        {/* Mobile header */}
        <div className="sticky top-0 z-40 flex h-16 items-center gap-x-4 border-b border-light-gray bg-white px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-slate-500"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-arctic-blue flex items-center justify-center">
                <span className="text-sm font-semibold text-slate-800">N</span>
              </div>
              <span className="text-lg font-semibold text-slate-800">Nordlyst</span>
            </div>
          </div>
          {user && (
            <button
              onClick={logout}
              className="p-2 text-slate-500 hover:text-slate-700"
            >
              <LogOut className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Content */}
        <main className="py-6 px-4 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};