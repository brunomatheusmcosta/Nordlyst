import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserPlus, User, Mail, Lock, ArrowRight } from 'lucide-react';
import { cn } from '../utils/cn';

export const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('As senhas não coincidem');
      return;
    }
    
    setIsLoading(true);
    
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (error) {
      // Error is handled in auth context
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-10 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-arctic-blue mb-4">
            <span className="text-2xl font-bold text-slate-800">N</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-800 mb-2">Nordlyst</h1>
          <p className="text-slate-500">Comece sua jornada de organização</p>
        </div>

        {/* Register form */}
        <div className="rounded-2xl border border-light-gray bg-white p-8 shadow-subtle">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-slate-800 mb-2">Crie sua conta</h2>
            <p className="text-slate-500">Organize sua vida com simplicidade</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                Nome completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-light-gray bg-white py-3 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                  placeholder="Seu nome"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-light-gray bg-white py-3 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-light-gray bg-white py-3 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">Mínimo 6 caracteres</p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">
                Confirmar senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-lg border border-light-gray bg-white py-3 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:border-arctic-blue focus:outline-none focus:ring-2 focus:ring-arctic-blue/20"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="terms"
                type="checkbox"
                className="h-4 w-4 rounded border-light-gray text-arctic-blue focus:ring-arctic-blue/20"
                required
              />
              <label htmlFor="terms" className="ml-2 text-sm text-slate-600">
                Concordo com os{' '}
                <Link to="/terms" className="text-arctic-blue hover:text-arctic-blue/80">
                  Termos de Serviço
                </Link>{' '}
                e{' '}
                <Link to="/privacy" className="text-arctic-blue hover:text-arctic-blue/80">
                  Política de Privacidade
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                'w-full rounded-lg bg-arctic-blue py-3 px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-arctic-blue/90 focus:outline-none focus:ring-2 focus:ring-arctic-blue/20',
                isLoading && 'opacity-70 cursor-not-allowed'
              )}
            >
              {isLoading ? (
                'Criando conta...'
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <UserPlus className="h-5 w-5" />
                  Criar conta
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-light-gray">
            <p className="text-center text-sm text-slate-600">
              Já tem uma conta?{' '}
              <Link to="/login" className="font-semibold text-arctic-blue hover:text-arctic-blue/80">
                Faça login
              </Link>
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <div className="h-6 w-6 rounded-full bg-arctic-blue flex items-center justify-center">
              <span className="text-xs font-semibold">✓</span>
            </div>
            <span>Interface limpa e minimalista</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <div className="h-6 w-6 rounded-full bg-arctic-blue flex items-center justify-center">
              <span className="text-xs font-semibold">✓</span>
            </div>
            <span>Gamificação discreta e motivadora</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <div className="h-6 w-6 rounded-full bg-arctic-blue flex items-center justify-center">
              <span className="text-xs font-semibold">✓</span>
            </div>
            <span>Organização completa da sua vida</span>
          </div>
        </div>
      </div>
    </div>
  );
};