import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Copy, Loader2, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { SectionHeader } from '@/components/common/SectionHeader';
import { createProjectOrder, type OrderCreatedResponse } from '@/services/orderApi';

const SERVICE_OPTIONS = [
  'Brand Identity & Visual Design',
  'UI/UX & Digital Experiences',
  'Full-Stack Web & Software Engineering',
  'Generative AI & Agentic Solutions',
  'Multi-Disciplinary Studio Partnership',
] as const;

const PAYMENT_OPTIONS = [
  'UPI',
  'Bank Transfer (NEFT / IMPS)',
  'Card / Payment Gateway',
  '50% Advance + 50% On Delivery',
  'Milestone-Based Payment',
] as const;

const BUDGET_OPTIONS = [
  '₹1,000 – ₹3,000',
  '₹5,000 – ₹10,000',
  'Custom',
  'To Be Discussed',
] as const;

const TIMELINE_OPTIONS = [
  'Immediate (2–4 Weeks)',
  '1–2 Months',
  '3–6 Months',
  'Flexible / Ongoing',
] as const;

const orderFormSchema = z.object({
  clientName: z.string().trim().min(2, 'Please enter your name.'),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/\D/g, '').length >= 6,
      'Enter a valid phone number (at least 6 digits).'
    ),
  email: z.string().trim().email('Please enter a valid email address.'),
  projectName: z.string().trim().min(2, 'Please enter your project name.'),
  serviceRequired: z.enum(SERVICE_OPTIONS),
  paymentOption: z.enum(PAYMENT_OPTIONS),
  budget: z.enum(BUDGET_OPTIONS),
  timeline: z.enum(TIMELINE_OPTIONS),
  projectDescription: z
    .string()
    .trim()
    .min(15, 'Please describe your project (at least 15 characters).')
    .max(3000),
  website: z.string().max(0).optional().default(''),
});

type OrderSchemaType = z.infer<typeof orderFormSchema>;

interface OrderSectionProps {
  embedded?: boolean;
}

export function OrderSection({ embedded = false }: OrderSectionProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<OrderCreatedResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OrderSchemaType>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      clientName: '',
      phone: '',
      email: '',
      projectName: '',
      serviceRequired: SERVICE_OPTIONS[2],
      paymentOption: PAYMENT_OPTIONS[0],
      budget: BUDGET_OPTIONS[0],
      timeline: TIMELINE_OPTIONS[1],
      projectDescription: '',
      website: '',
    },
  });

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<{
        serviceCategory?: (typeof SERVICE_OPTIONS)[number];
        projectName?: string;
      }>;
      if (customEvent.detail?.serviceCategory) {
        setValue('serviceRequired', customEvent.detail.serviceCategory);
      }
      if (customEvent.detail?.projectName) {
        setValue('projectName', customEvent.detail.projectName);
      }
    };
    window.addEventListener('visarg-select-order-service', handler);
    return () => window.removeEventListener('visarg-select-order-service', handler);
  }, [setValue]);

  const watchedName = watch('clientName');
  const watchedPhone = watch('phone');

  const previewName = watchedName
    .trim()
    .split(/\s+/)[0]
    .replace(/[^a-zA-Z0-9_-]/g, '');
  const previewDigits = watchedPhone.replace(/\D/g, '').slice(0, 6);
  const previewOrderId =
    previewName && previewDigits.length === 6 ? `${previewName}@${previewDigits}` : null;

  const onSubmit = async (values: OrderSchemaType) => {
    setSubmitError(null);
    setCreatedOrder(null);
    try {
      const result = await createProjectOrder(values);
      setCreatedOrder(result);
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to place your order right now.'
      );
    }
  };

  const handleCopyId = () => {
    if (!createdOrder) return;
    void navigator.clipboard.writeText(createdOrder.orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputCls =
    'mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-white/30 transition-colors focus:border-[#06BBD9] focus:outline-none focus:ring-1 focus:ring-[#06BBD9]';

  const content = (
    <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                eyebrow="Project Order Form"
                title="Place Your Project Order."
                subtitle="Submit your project details, choose your preferred payment option, and receive an instant Order ID to track live progress."
              />

              <div className="mt-8 rounded-2xl border border-white/[0.1] bg-[#050505]/70 p-6 backdrop-blur-xl">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06BBD9]">
                  Your Auto-Generated Order ID
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                  Formatted automatically from your first name and the first 6 digits of
                  your phone number:
                </p>
                <p className="mt-3 font-mono text-lg font-bold text-white">
                  {previewOrderId || 'Name@123456'}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="rounded-3xl border border-white/[0.12] bg-[#050505]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-10"
              >
                <div className="hidden" aria-hidden="true">
                  <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="order-clientName" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                      Client Name <span className="text-[#06BBD9]">*</span>
                    </label>
                    <input
                      id="order-clientName"
                      type="text"
                      placeholder="Your name"
                      className={inputCls}
                      {...register('clientName')}
                    />
                    {errors.clientName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.clientName.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                      Phone Number <span className="text-[#06BBD9]">*</span>
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      placeholder="e.g. 9876543210"
                      className={inputCls}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-400">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="order-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                      Email Address <span className="text-[#06BBD9]">*</span>
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      placeholder="you@example.com"
                      className={inputCls}
                      {...register('email')}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-projectName" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                      Project Name <span className="text-[#06BBD9]">*</span>
                    </label>
                    <input
                      id="order-projectName"
                      type="text"
                      placeholder="e.g. Nova Brand & Web App"
                      className={inputCls}
                      {...register('projectName')}
                    />
                    {errors.projectName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.projectName.message}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="order-service" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                      Service Required <span className="text-[#06BBD9]">*</span>
                    </label>
                    <select id="order-service" className={inputCls} {...register('serviceRequired')}>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#080D1B]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="order-payment" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                      Payment Option <span className="text-[#06BBD9]">*</span>
                    </label>
                    <select id="order-payment" className={inputCls} {...register('paymentOption')}>
                      {PAYMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#080D1B]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="order-budget" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                      Project Budget (₹) <span className="text-[#06BBD9]">*</span>
                    </label>
                    <select id="order-budget" className={inputCls} {...register('budget')}>
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#080D1B]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="order-timeline" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                      Target Timeline <span className="text-[#06BBD9]">*</span>
                    </label>
                    <select id="order-timeline" className={inputCls} {...register('timeline')}>
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#080D1B]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="order-description" className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                    Project Description <span className="text-[#06BBD9]">*</span>
                  </label>
                  <textarea
                    id="order-description"
                    rows={4}
                    placeholder="Describe your project goals, deliverables, and key requirements..."
                    className={inputCls}
                    {...register('projectDescription')}
                  />
                  {errors.projectDescription && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.projectDescription.message}
                    </p>
                  )}
                </div>

                {createdOrder && (
                  <div
                    role="status"
                    className="mt-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-sm text-emerald-100"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                        <div>
                          <p className="font-semibold">
                            Order placed for {createdOrder.projectName}!
                          </p>
                          <p className="mt-1 text-xs text-emerald-200/85">
                            Your Project Order ID:{' '}
                            <span className="font-mono text-sm font-bold text-white">
                              {createdOrder.orderId}
                            </span>
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyId}
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200 hover:bg-emerald-500/25"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copied ? 'Copied' : 'Copy ID'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {submitError && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <p>{submitError}</p>
                  </div>
                )}

                <div className="mt-8 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2.5 rounded-full bg-visarg-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(8,123,250,0.3)] transition-all hover:shadow-[0_0_32px_rgba(6,187,217,0.45)] disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Placing Order...</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>Place Project Order</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
  );

  if (embedded) {
    return (
      <div id="order" className="mt-20 border-t border-white/[0.08] pt-16">
        {content}
      </div>
    );
  }

  return (
    <section
      id="order"
      className="relative border-t border-white/[0.06] bg-[#080D1B]/45 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <SpatialBlock3D tiltIntensity={2} depthShift={10} className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {content}
      </SpatialBlock3D>
    </section>
  );
}
