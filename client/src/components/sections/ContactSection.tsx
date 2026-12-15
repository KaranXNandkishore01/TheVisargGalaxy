import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import { SectionHeader } from '@/components/common/SectionHeader';
import { STUDIO_CONFIG } from '@/lib/env';
import { submitProjectInquiry } from '@/services/inquiryApi';

const SERVICE_OPTIONS = [
  'Brand Identity & Visual Design',
  'UI/UX & Digital Experiences',
  'Full-Stack Web & Software Engineering',
  'Generative AI & Agentic Solutions',
  'Multi-Disciplinary Studio Partnership',
] as const;

const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
  'To Be Discussed',
] as const;

const TIMELINE_OPTIONS = [
  'Immediate (2–4 Weeks)',
  '1–2 Months',
  '3–6 Months',
  'Flexible / Ongoing',
] as const;

const inquiryFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
  email: z.string().trim().email('Please enter a valid email address.'),
  company: z.string().trim().max(140).optional().default(''),
  serviceRequired: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a service.' }),
  }),
  budget: z.enum(BUDGET_OPTIONS, {
    errorMap: () => ({ message: 'Please select an estimated budget.' }),
  }),
  timeline: z.enum(TIMELINE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a target timeline.' }),
  }),
  description: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters about your project.')
    .max(3000, 'Description cannot exceed 3000 characters.'),
  website: z.string().max(0).optional().default(''),
});

type InquirySchemaType = z.infer<typeof inquiryFormSchema>;

export function ContactSection() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquirySchemaType>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      company: '',
      serviceRequired: SERVICE_OPTIONS[0],
      budget: BUDGET_OPTIONS[1],
      timeline: TIMELINE_OPTIONS[1],
      description: '',
      website: '',
    },
  });

  const onSubmit = async (values: InquirySchemaType) => {
    setSubmitError(null);
    setReferenceId(null);

    try {
      const response = await submitProjectInquiry(values);
      setReferenceId(response.data?.referenceId || 'Confirmed');
      reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit your inquiry right now. Please try again.'
      );
    }
  };

  const inputClasses =
    'mt-2 w-full rounded-xl border border-white/12 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-white/30 transition-colors focus:border-[#06BBD9] focus:outline-none focus:ring-1 focus:ring-[#06BBD9]';

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-[#080D1B]/40 py-24 sm:py-32"
    >
      <SpatialBlock3D tiltIntensity={2} depthShift={12} className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                eyebrow="Project Inquiry"
                title="Have an Idea? Let's Make It Real."
                subtitle="Tell us what you're imagining. We'll help turn it into something meaningful."
              />

              <div className="mt-10 space-y-6 border-t border-white/[0.08] pt-8 text-sm text-[#A1A1AA]">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
                    Direct Studio Channel
                  </p>
                  <a
                    href={`mailto:${STUDIO_CONFIG.contactEmail}`}
                    className="mt-2 inline-block text-base font-medium text-[#06BBD9] transition-colors hover:text-white"
                  >
                    {STUDIO_CONFIG.contactEmail}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
                    What Happens Next
                  </p>
                  <p className="mt-2 leading-relaxed">
                    Every inquiry is validated, persisted securely, and reviewed by our
                    design and engineering leads to prepare a focused discovery call.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="rounded-3xl border border-white/[0.12] bg-[#080D1B]/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-colors duration-300 hover:border-[#06BBD9]/35 sm:p-10"
              >
                {/* Honeypot field for spam protection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register('website')}
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-white/80"
                    >
                      Full Name <span className="text-[#06BBD9]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Your name"
                      className={inputClasses}
                      {...register('fullName')}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-white/80"
                    >
                      Email Address <span className="text-[#06BBD9]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@organization.com"
                      className={inputClasses}
                      {...register('email')}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-white/80"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Optional"
                      className={inputClasses}
                      {...register('company')}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-white/80"
                    >
                      Service Required <span className="text-[#06BBD9]">*</span>
                    </label>
                    <select
                      id="serviceRequired"
                      className={inputClasses}
                      {...register('serviceRequired')}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#080D1B]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-white/80"
                    >
                      Project Budget <span className="text-[#06BBD9]">*</span>
                    </label>
                    <select id="budget" className={inputClasses} {...register('budget')}>
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#080D1B]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="timeline"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-white/80"
                    >
                      Project Timeline <span className="text-[#06BBD9]">*</span>
                    </label>
                    <select
                      id="timeline"
                      className={inputClasses}
                      {...register('timeline')}
                    >
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#080D1B]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="description"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-white/80"
                  >
                    Project Description <span className="text-[#06BBD9]">*</span>
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    placeholder="Share your goals, scope, or the problem you want to solve..."
                    className={inputClasses}
                    {...register('description')}
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                {/* Status Banners */}
                {referenceId && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <p className="font-medium">Inquiry received successfully.</p>
                      <p className="mt-1 text-xs text-emerald-200/80">
                        Reference ID: <span className="font-mono">{referenceId}</span>
                      </p>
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

                <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#A1A1AA]">
                    Protected by schema validation &amp; rate limiting.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-visarg-gradient px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_24px_rgba(8,123,250,0.3)] transition-all hover:shadow-[0_0_32px_rgba(6,187,217,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </SpatialBlock3D>
    </section>
  );
}
