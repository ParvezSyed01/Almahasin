// Multi-line input wired to react-hook-form. Same props as Input.
export default function Textarea({ label, name, register, rules, error, placeholder, hint, rows = 4 }) {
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
      <textarea
        id={name}
        rows={rows}
        placeholder={placeholder}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy}
        className={`w-full resize-y rounded-lg border bg-white px-4 py-3 text-base text-slate-900 transition placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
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
