import { Reveal } from '@/components/animations/Reveal';
import { STUDIO_CONFIG } from '@/lib/env';
import { usePageMeta } from '@/hooks/usePageMeta';

interface LegalProps {
  mode: 'privacy' | 'terms';
}

export default function Legal({ mode }: LegalProps) {
  const isPrivacy = mode === 'privacy';

  usePageMeta(
    isPrivacy
      ? 'Privacy Policy — The Visarg Galaxy'
      : 'Terms & Conditions — The Visarg Galaxy',
    isPrivacy
      ? 'Privacy policy for The Visarg Galaxy website and project inquiry submissions.'
      : 'Terms and conditions for using The Visarg Galaxy website.'
  );

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
            Legal Information
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>

          <div className="mt-10 space-y-6 border-t border-white/[0.08] pt-8 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {isPrivacy ? (
              <>
                <p>
                  {STUDIO_CONFIG.brandName} collects only the information you voluntarily
                  submit through the project inquiry form (name, email, organization,
                  project scope, budget, timeline, and description) for the purpose of
                  responding to your inquiry.
                </p>
                <p>
                  Inquiry submissions are validated, rate-limited, and stored securely in
                  our database. We do not sell or expose private inquiry records publicly.
                </p>
                <p>
                  For privacy questions or data removal requests, contact{' '}
                  <a
                    href={`mailto:${STUDIO_CONFIG.contactEmail}`}
                    className="text-[#06BBD9] underline"
                  >
                    {STUDIO_CONFIG.contactEmail}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  All brand assets, including the official {STUDIO_CONFIG.brandName}{' '}
                  symbol and wordmark, visual compositions, and codebase architecture on
                  this website are the intellectual property of {STUDIO_CONFIG.brandName}.
                </p>
                <p>
                  Portfolio items and editorial articles marked as Demo Concepts or Demo
                  Editorial represent studio explorations and illustrative capabilities.
                </p>
                <p>
                  Project engagements are governed by separate written statements of work
                  agreed upon between {STUDIO_CONFIG.brandName} and each client.
                </p>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
