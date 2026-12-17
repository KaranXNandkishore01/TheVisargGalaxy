import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Send, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { submitProjectInquiry } from '@/services/inquiryApi';

export interface QuoteSelection {
  serviceLabel: string;
  mappedCategory:
    | 'Brand Identity & Visual Design'
    | 'UI/UX & Digital Experiences'
    | 'Full-Stack Web & Software Engineering'
    | 'Generative AI & Agentic Solutions'
    | 'Multi-Disciplinary Studio Partnership';
}

interface QuoteModalProps {
  selection: QuoteSelection | null;
  onClose: () => void;
}

const quoteSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/\D/g, '').length >= 6,
      'Please enter a valid phone number.'
    ),
  serviceName: z.string().trim().min(2, 'Please specify the service required.'),
  description: z
    .string()
    .trim()
    .min(15, 'Please share at least 15 characters about your project.')
    .max(2500),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export function QuoteModal({ selection, onClose }: QuoteModalProps) {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      serviceName: selection?.serviceLabel || '',
      description: '',
    },
  });

  useEffect(() => {
    if (selection) {
      setValue('serviceName', selection.serviceLabel);
      setSubmitError(null);
      setReferenceId(null);
    }
  }, [selection, setValue]);

  useEffect(() => {
    if (!selection) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selection, onClose]);

  if (!selection) return null;

  const onSubmit = async (values: QuoteFormValues) => {
    setSubmitError(null);
    try {
      const result = await submitProjectInquiry({
        fullName: values.fullName,
        email: values.email,
        company: `Phone: ${values.phone}`,
        serviceRequired: selection.mappedCategory,
        budget: 'Custom',
        timeline: 'Flexible / Ongoing',
        description: `[Quote Request: ${values.serviceName} | Phone: ${values.phone}]\n${values.description}`,
        website: '',
      });
      setReferenceId(result.data?.referenceId || 'Confirmed');
      reset({
        fullName: '',
        email: '',
        phone: '',
        serviceName: selection.serviceLabel,
        description: '',
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to send quotation request.'
      );
    }
  };

  const inputCls =
    'mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505]/90 px-4 py-2.5 text-sm text-white placeholder-white/30 focus:border-[#06BBD9] focus:outline-none focus:ring-1 focus:ring-[#06BBD9]';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/[0.14] bg-[#080D1B]/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#06BBD9]">
              Request Quotation
            </p>
            <h3
              id="quote-modal-title"
              className="mt-1 font-display text-2xl font-bold text-white"
            >
              Get a Custom Quote
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-[#06BBD9]/60 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quote-name"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80"
              >
                Name <span className="text-[#06BBD9]">*</span>
              </label>
              <input
                id="quote-name"
                type="text"
                placeholder="Your full name"
                className={inputCls}
                {...register('fullName')}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-rose-400">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-phone"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80"
              >
                Phone Number <span className="text-[#06BBD9]">*</span>
              </label>
              <input
                id="quote-phone"
                type="tel"
                placeholder="e.g. +91 9876543210"
                className={inputCls}
                {...register('phone')}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-rose-400">{errors.phone.message}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="quote-email"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80"
            >
              Email Address <span className="text-[#06BBD9]">*</span>
            </label>
            <input
              id="quote-email"
              type="email"
              placeholder="you@company.com"
              className={inputCls}
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-service"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80"
            >
              Service Required <span className="text-[#06BBD9]">*</span>
            </label>
            <input
              id="quote-service"
              type="text"
              className={inputCls}
              {...register('serviceName')}
            />
            {errors.serviceName && (
              <p className="mt-1 text-xs text-rose-400">{errors.serviceName.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-description"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80"
            >
              Project Description <span className="text-[#06BBD9]">*</span>
            </label>
            <textarea
              id="quote-description"
              rows={3}
              placeholder="Share your goals, scope, timeline, or any specific requirements..."
              className={inputCls}
              {...register('description')}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-rose-400">{errors.description.message}</p>
            )}
          </div>

          {referenceId && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-200"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <div>
                <p className="font-semibold">Quotation request received.</p>
                <p className="mt-0.5">
                  Reference ID: <span className="font-mono">{referenceId}</span>
                </p>
              </div>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent('visarg-select-order-service', {
                    detail: {
                      serviceCategory: selection.mappedCategory,
                      projectName: selection.serviceLabel.split('(')[0].trim(),
                    },
                  })
                );
                onClose();
                const orderEl = document.getElementById('order');
                if (orderEl) {
                  orderEl.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigate('/#order');
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#06BBD9] transition-colors hover:underline"
            >
              <span>Go to Full Order Form</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white/80 hover:border-white/30"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-visarg-gradient px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(8,123,250,0.3)] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Submit Quote Request</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
