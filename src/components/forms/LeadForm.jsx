import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { submitLead } from '../../lib/submitLead';
import { SITE } from '../../lib/siteConfig';

// One form component for all three enquiry types.
// The fields come from `config` (see formConfigs.js).
export default function LeadForm({ config }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { consent: false } });

  // 'idle' | 'success' | 'error'
  const [status, setStatus] = useState('idle');
  const Icon = config.icon;

  const onSubmit = async (data) => {
    setStatus('idle');
    try {
      await submitLead(config.id, data);
      reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={30} />
        </span>
        <h3 className="text-xl font-semibold text-navy-900">Thank you, we have received your details</h3>
        <p className="max-w-sm text-slate-600">Our team will review your request and get in touch with you shortly.</p>
        <Button variant="secondary" onClick={() => setStatus('idle')}>
          Submit another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {config.fields.map((field) => {
          const rules = { required: field.required, pattern: field.pattern };
          const shared = {
            label: field.label,
            name: field.name,
            register,
            rules,
            error: errors[field.name],
            hint: field.hint,
          };

          return field.options ? (
            <Select key={field.name} {...shared} options={field.options} placeholder={field.placeholder} />
          ) : (
            <Input key={field.name} {...shared} type={field.type} placeholder={field.placeholder} autoComplete={field.autoComplete} />
          );
        })}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
          <input
            type="checkbox"
            aria-invalid={errors.consent ? 'true' : 'false'}
            className="mt-1 h-4 w-4 shrink-0 accent-navy-700"
            {...register('consent', { required: 'Please accept to continue' })}
          />
          <span>
            I agree to be contacted about my enquiry and accept the{' '}
            <Link to="/privacy" className="font-medium text-navy-700 underline underline-offset-2 hover:text-navy-900">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">
            {errors.consent.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>
            We could not send your details. Please try again, or call us on{' '}
            <a href={SITE.phoneHref} className="font-semibold underline">
              {SITE.phone}
            </a>
            .
          </p>
        </div>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : <Icon size={20} />}
        {isSubmitting ? 'Submitting...' : config.submitLabel}
      </Button>
    </form>
  );
}
