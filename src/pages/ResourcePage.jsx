import { Edit2, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import Button from '../components/Button';
import Notice from '../components/Notice';
import ResourceForm from '../components/ResourceForm';
import { useAuth } from '../context/AuthContext';
import { resources } from '../config/resources';
import { api } from '../services/api';
import { compactPayload, formatCurrency, formatDate } from '../utils/format';

export default function ResourcePage({ resourceKey }) {
  const config = resources[resourceKey];
  const { isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const title = useMemo(() => config.title, [config.title]);

  useEffect(() => {
    loadItems();
  }, [resourceKey]);

  async function loadItems() {
    setLoading(true);
    setNotice(null);
    try {
      setItems(await api.listResource(config.path));
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(values) {
    setSaving(true);
    setNotice(null);
    try {
      const payload = compactPayload(values);
      if (editing) {
        await api.updateResource(config.path, getItemId(editing), payload);
        setNotice({ type: 'success', message: `${config.singular} atualizado com sucesso.` });
      } else {
        await api.createResource(config.path, payload);
        setNotice({ type: 'success', message: `${config.singular} cadastrado com sucesso.` });
      }
      setShowForm(false);
      setEditing(null);
      await loadItems();
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    const label = item.name || item.title || getItemId(item);
    if (!window.confirm(`Remover ${label}?`)) {
      return;
    }

    setNotice(null);
    try {
      await api.deleteResource(config.path, getItemId(item));
      setNotice({ type: 'success', message: `${config.singular} removido com sucesso.` });
      await loadItems();
    } catch (error) {
      setNotice({ type: 'error', message: error.message });
    }
  }

  function getItemId(item) {
    return item?.id ?? item?._id;
  }

  function renderValue(item, key) {
    if (key === 'price') {
      return formatCurrency(item[key]);
    }
    if (key === 'engineCapacity') {
      return `${item[key]} cc`;
    }

    return item[key] ?? '-';
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">
            Listagem protegida por JWT. Escrita liberada para administradores.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={loadItems}>
            <RefreshCw size={17} />
            Atualizar
          </Button>
          {isAdmin ? (
            <Button
              onClick={() => {
                setEditing(null);
                setShowForm(true);
              }}
            >
              <Plus size={17} />
              Novo
            </Button>
          ) : null}
        </div>
      </div>

      {!isAdmin ? <Notice message="Seu usuario pode consultar os itens, mas o backend bloqueia cadastro, edicao e remocao." /> : null}
      <Notice type={notice?.type} message={notice?.message} onClose={() => setNotice(null)} />

      {showForm ? (
        <ResourceForm
          fields={config.fields}
          initialData={editing}
          submitLabel={editing ? 'Salvar alteracoes' : 'Cadastrar'}
          loading={saving}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onSubmit={handleSubmit}
        />
      ) : null}

      <section className="overflow-hidden rounded-md border border-line bg-white shadow-panel">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-line">
            <thead className="bg-slate-50">
              <tr>
                {config.columns.map(([, label]) => (
                  <th key={label} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    {label}
                  </th>
                ))}
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Criado em</th>
                {isAdmin ? <th className="w-28 px-4 py-3 text-right text-xs font-bold uppercase tracking-wide text-slate-500">Acoes</th> : null}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {loading ? (
                <tr>
                  <td className="px-4 py-8 text-center text-sm text-slate-500" colSpan={config.columns.length + 2}>
                    Carregando...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td className="px-4 py-8 text-center text-sm text-slate-500" colSpan={config.columns.length + 2}>
                    Nenhum registro encontrado.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={getItemId(item)} className="hover:bg-slate-50">
                    {config.columns.map(([key]) => (
                      <td key={key} className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">
                        {renderValue(item, key)}
                      </td>
                    ))}
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-500">
                      {formatDate(item.createdAt || item.created_at)}
                    </td>
                    {isAdmin ? (
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="secondary"
                            className="h-9 w-9 px-0"
                            title="Editar"
                            onClick={() => {
                              setEditing(item);
                              setShowForm(true);
                            }}
                          >
                            <Edit2 size={16} />
                          </Button>
                          <Button variant="danger" className="h-9 w-9 px-0" title="Remover" onClick={() => handleDelete(item)}>
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    ) : null}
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
