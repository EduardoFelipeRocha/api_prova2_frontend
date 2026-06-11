export default function Field({ label, name, type = 'text', as = 'input', options = [], ...props }) {
  const inputClass =
    'focus-ring mt-1 h-11 w-full rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-slate-400';

  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      {as === 'select' ? (
        <select name={name} className={inputClass} {...props}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input name={name} type={type} className={inputClass} {...props} />
      )}
    </label>
  );
}
