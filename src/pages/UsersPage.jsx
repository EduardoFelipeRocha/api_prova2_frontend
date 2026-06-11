import { Edit2, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import Button from '../components/Button';
import Field from '../components/Field';
import Notice from '../components/Notice';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { compactPayload, formatDate } from '../utils/format';

const emptyForm = { name: '', email: '', password: '', role: 'user' };

export default function UsersPage() {
  const { user, isAdmin, updateStoredUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    if (!isAdmin) {
      setNotice({ type: 'error', message: 'Apenas administradores podem listar usuarios.' });
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      setUsers(await api.listUsers());
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  }

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEdit(selected) {
    setEditing(selected);
    setForm({ name: selected.name, email: selected.email, password: '', role: selected.role });
    setShowForm(true);
  }

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setNotice(null);

    try {
      const payload = compactPayload(form);
      let savedUser;

      if (editing) {
        savedUser = await api.updateUser(getUserId(editing), payload);
        setNotice({ type: 'success', message: 'Usuario atualizado com sucesso.' });
      } else {
        savedUser = await api.createUser(payload);
        setNotice({ type: 'success', message: 'Usuario cadastrado com sucesso.' });
      }

      if (getUserId(savedUser) === getUserId(user)) {
        updateStoredUser(savedUser);
      }

      setShowForm(false);
      setEditing(null);
      setForm(emptyForm);
      await loadUsers();
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(selected) {
    if (!window.confirm(`Remover ${selected.name}?`)) {
      return;
    }

    setNotice(null);
    try {
      await api.deleteUser(getUserId(selected));
      setNotice({ type: 'success', message: 'Usuario removido com sucesso.' });
      await loadUsers();
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
    }
  }

  function getUserId(selected) {
    return selected?.id ?? selected?._id;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Usuarios</h1>
          <p className="mt-1 text-sm text-slate-600">CRUD administrativo conectado as rotas protegidas do backend.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={loadUsers}>
            <RefreshCw size={17} />
            Atualizar
          </Button>
          <Button onClick={openCreate}>
            <Plus size={17} />
            Novo
          </Button>
        </div>
      </div>

      <Notice type={notice?.type} message={notice?.message} onClose={() => setNotice(null)} />

      {showForm ? (
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-md border border-line bg-white p-4 shadow-panel">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Field label="Nome" name="name" value={form.name} onChange={handleChange} minLength={2} required />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
            <Field
              label={editing ? 'Nova senha' : 'Senha'}
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required={!editing}
            />
            <Field
              label="Perfil"
              name="role"
              as="select"
              value={form.role}
              onChange={handleChange}
              options={[
                { value: 'user', label: 'Usuario' },
                { value: 'admin', label: 'Admin' }
              ]}
            />
          </div>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Salvando...' : editing ? 'Salvar alteracoes' : 'Cadastrar'}
            </Button>
          </div>
        </form>
      ) : null}

      <section className="overflow-hidden rounded-md border border-line bg-white shadow-panel">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-line">
            <thead className="bg-slate-50">
              <tr>
                {['ID', 'Nome', 'Email', 'Perfil', 'Criado em', 'Acoes'].map((header) => (
                  <th key={header} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {loading ? (
                <tr>
                  <td className="px-4 py-8 text-center text-sm text-slate-500" colSpan={6}>
                    Carregando...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td className="px-4 py-8 text-center text-sm text-slate-500" colSpan={6}>
                    Nenhum usuario encontrado.
                  </td>
                </tr>
              ) : (
                users.map((item) => (
                  <tr key={getUserId(item)} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-500">{getUserId(item)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm font-semibold text-ink">{item.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{item.email}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{item.role}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-500">{formatDate(item.createdAt || item.created_at)}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button variant="secondary" className="h-9 w-9 px-0" title="Editar" onClick={() => openEdit(item)}>
                          <Edit2 size={16} />
                        </Button>
                        <Button variant="danger" className="h-9 w-9 px-0" title="Remover" onClick={() => handleDelete(item)}>
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
