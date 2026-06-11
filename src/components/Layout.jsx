import { Car, Gauge, LogOut, Menu, Shirt, Users, X } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useState } from 'react';
import Button from './Button';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Painel', icon: Gauge },
  { to: '/cars', label: 'Carros', icon: Car },
  { to: '/motorcycles', label: 'Motos', icon: Gauge },
  { to: '/clothing-brands', label: 'Marcas', icon: Shirt },
  { to: '/users', label: 'Usuarios', icon: Users, admin: true }
];

export default function Layout() {
  const { user, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="focus-ring rounded-md p-2 text-slate-700 md:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label="Abrir menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
            <div>
              <p className="text-base font-bold text-ink">P2 Fabricio</p>
              <p className="text-xs text-slate-500">API integrada</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-ink">{user?.name}</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">{user?.role}</p>
            </div>
            <Button variant="ghost" onClick={logout} title="Sair">
              <LogOut size={18} />
              <span className="hidden sm:inline">Sair</span>
            </Button>
          </div>
        </div>
        <nav className={`${open ? 'block' : 'hidden'} border-t border-line bg-white md:block`}>
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-2 sm:px-6 md:flex-row">
            {links
              .filter((link) => !link.admin || isAdmin)
              .map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold transition ${
                      isActive ? 'bg-teal-50 text-ocean' : 'text-slate-600 hover:bg-slate-100'
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
