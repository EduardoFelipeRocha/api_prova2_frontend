import { Car, Gauge, Shirt, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const cards = [
  { to: '/cars', title: 'Carros', text: 'Catalogo de marcas, modelos, anos, cores e valores.', icon: Car, color: 'bg-teal-50 text-ocean' },
  { to: '/motorcycles', title: 'Motos', text: 'Controle de motos com cilindrada e preco.', icon: Gauge, color: 'bg-sky-50 text-sky-700' },
  { to: '/clothing-brands', title: 'Marcas', text: 'Marcas de roupa por pais, categoria e fundacao.', icon: Shirt, color: 'bg-pink-50 text-berry' },
  { to: '/users', title: 'Usuarios', text: 'Administracao de contas e perfis.', icon: Users, color: 'bg-amber-50 text-amber-700', admin: true }
];

export default function Dashboard() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-line bg-white p-5 shadow-panel">
        <p className="text-sm font-semibold uppercase tracking-wide text-ocean">Sessao autenticada</p>
        <h1 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">Ola, {user?.name}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Seu perfil atual e <strong>{user?.role}</strong>. As operacoes protegidas aparecem conforme as permissoes do backend.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards
          .filter((card) => !card.admin || isAdmin)
          .map(({ to, title, text, icon: Icon, color }) => (
            <Link
              key={to}
              to={to}
              className="rounded-md border border-line bg-white p-5 shadow-panel transition hover:-translate-y-0.5 hover:border-ocean"
            >
              <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-md ${color}`}>
                <Icon size={22} />
              </div>
              <h2 className="text-lg font-bold text-ink">{title}</h2>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </Link>
          ))}
      </section>
    </div>
  );
}
