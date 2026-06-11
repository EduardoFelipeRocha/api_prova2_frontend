import { useEffect, useState } from 'react';
import Button from './Button';
import Field from './Field';

export default function ResourceForm({ fields, initialData, submitLabel, onSubmit, onCancel, loading }) {
  const [values, setValues] = useState({});

  useEffect(() => {
    setValues(
      Object.fromEntries(fields.map((field) => [field.name, initialData?.[field.name] ?? field.defaultValue ?? '']))
    );
  }, [fields, initialData]);

  function handleChange(event) {
    const { name, value, type } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === 'number' && value !== '' ? Number(value) : value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-md border border-line bg-white p-4 shadow-panel">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => (
          <Field key={field.name} {...field} value={values[field.name] ?? ''} onChange={handleChange} required />
        ))}
      </div>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Salvando...' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
