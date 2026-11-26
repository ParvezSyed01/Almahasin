import { ChevronDown } from 'lucide-react';

// Dropdown wired to react-hook-form. Same props as Input, plus `options` (array of strings).
export default function Select({ label, name, register, rules, error, options = [], placeholder = 'Select an option', hint }) {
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
      <div className="relative">
        <select
          id={name}
          defaultValue=""
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          className={`h-12 w-full appearance-none rounded-lg border bg-white pl-4 pr-10 text-base text-slate-900 transition focus:outline-none focus:ring-2 ${
            error
              ? 'border-red-500 focus:ring-red-200'
              : 'border-slate-300 hover:border-slate-400 focus:border-navy-600 focus:ring-navy-600/20'
          }`}
          {...register(name, rules)}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown size={18} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
      </div>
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
