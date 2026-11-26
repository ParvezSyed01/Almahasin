// Text input wired to react-hook-form.
// `rules` is the second argument of register(), e.g. { required: 'Name is required' }.
export default function Input({
  label,
  name,
  type = 'text',
  register,
  rules,
  error,
  placeholder,
  autoComplete = 'off',
  hint,
}) {
  const describedBy = error ? `${name}-error` : hint ? `${name}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-slate-700">
        {label}
        {rules?.required && (
          <span className="text-red-600" aria-hidden="true">
            {' '}*
          </span>
        )}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy}
        className={`h-12 w-full rounded-lg border bg-white px-4 text-base text-slate-900 transition placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-500 focus:ring-red-200'
            : 'border-slate-300 hover:border-slate-400 focus:border-navy-600 focus:ring-navy-600/20'
        }`}
        {...register(name, rules)}
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="text-sm text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} role="alert" className="text-sm font-medium text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
}
