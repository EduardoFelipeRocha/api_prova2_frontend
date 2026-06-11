import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Lock, LogIn, UserPlus } from 'lucide-react';
import Button from '../components/Button';
import Field from '../components/Field';
import Notice from '../components/Notice';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const target = location.state?.from?.pathname || '/';

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (mode === 'register') {
        await register(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate(target, { replace: true });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f5f7fb] lg:grid-cols-[1.1fr_0.9fr]">
      <section className="hidden bg-[url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center lg:block">
        <div className="flex h-full items-end bg-ink/55 p-10">
          <div className="max-w-xl text-white">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-100">Frontend + Backend</p>
            <h1 className="mt-3 text-5xl font-bold">P2 Fabricio</h1>
            <p className="mt-4 text-lg text-slate-100">
              Painel responsivo para autenticar usuarios e administrar os recursos da API.
            </p>
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-ocean text-white">
              <Lock size={24} />
            </div>
            <h2 className="text-3xl font-bold text-ink">{mode === 'login' ? 'Entrar' : 'Criar conta'}</h2>
            <p className="mt-2 text-sm text-slate-600">Acesse sua conta para consumir as rotas protegidas da API.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 rounded-md border border-line bg-white p-5 shadow-panel">
            <Notice type="error" message={message} onClose={() => setMessage(null)} />
            {mode === 'register' ? (
              <Field label="Nome" name="name" value={form.name} onChange={handleChange} minLength={2} required />
            ) : null}
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
            <Field
              label="Senha"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              minLength={mode === 'register' ? 8 : 1}
              required
            />
            <Button className="w-full" type="submit" disabled={loading}>
              {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
              {loading ? 'Enviando...' : mode === 'login' ? 'Entrar' : 'Cadastrar'}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            {mode === 'login' ? 'Ainda nao tem conta?' : 'Ja tem conta?'}{' '}
            <button
              type="button"
              className="font-semibold text-ocean hover:text-teal-800"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setMessage(null);
              }}
            >
              {mode === 'login' ? 'Cadastre-se' : 'Entrar'}
            </button>
          </p>
          <Link to="/" className="sr-only">
            Ir para o painel
          </Link>
        </div>
      </section>
    </main>
  );
}
