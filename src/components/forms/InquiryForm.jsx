import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import { waLink } from '../../lib/siteConfig';

// Enquiry form that opens WhatsApp with the details filled in.
// The fields and the WhatsApp number come from `config` (see src/data/forms.js).
//
// Note: nothing is stored on a server. The enquiry only reaches you when the visitor
// presses Send inside WhatsApp.
export default function InquiryForm({ config }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { consent: false } });

  const [sent, setSent] = useState(false);

  const onSubmit = (data) => {
    const lines = config.fields.filter((field) => data[field.name]).map((field) => `${field.label}: ${data[field.name]}`);
    const text = `${config.greeting}\n\n${lines.join('\n')}`;
    const number = config.routeBy ? (config.routeBy.numbers[data[config.routeBy.field]] ?? config.whatsapp) : config.whatsapp;
    const url = waLink(number, text);

    // If the browser blocks the new tab, open WhatsApp in this tab instead.
    const opened = window.open(url, '_blank');
    if (!opened) window.location.assign(url);

    reset();
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={30} />
        </span>
        <h3 className="text-xl font-semibold text-navy-900">WhatsApp is opening with your details</h3>
        <p className="max-w-sm text-slate-600">
          Your enquiry is not sent until you press <strong>Send</strong> inside WhatsApp. If nothing opened, check that
          WhatsApp is installed or allowed in your browser.
        </p>
        <Button variant="secondary" onClick={() => setSent(false)}>
          Fill the form again
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {config.fields.map((field) => {
          const rules = {
            required: field.required,
            pattern: field.pattern ? { value: field.pattern, message: field.patternMessage } : undefined,
          };
          const shared = {
            label: field.label,
            name: field.name,
            register,
            rules,
            error: errors[field.name],
            placeholder: field.placeholder,
          };

          let control;
          if (field.options) {
            control = <Select {...shared} options={field.options} />;
          } else if (field.textarea) {
            control = <Textarea {...shared} />;
          } else {
            control = <Input {...shared} type={field.type} autoComplete={field.autoComplete} />;
          }

          const wide = field.textarea || field.name === 'service';
          return (
            <div key={field.name} className={wide ? 'sm:col-span-2' : ''}>
              {control}
            </div>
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

      <Button type="submit" size="lg" className="w-full">
        <MessageCircle size={20} aria-hidden="true" />
        {config.submitLabel}
      </Button>
    </form>
  );
}
