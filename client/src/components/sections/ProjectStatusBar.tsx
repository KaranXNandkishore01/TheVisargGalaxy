import { AlertCircle, CheckCircle2, Loader2, Search } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { SpatialBlock3D } from '@/components/animations/SpatialBlock3D';
import {
  fetchProjectStatus,
  type ProjectOrderStatus,
  type ProjectStatusResponse,
} from '@/services/orderApi';

const STATUS_STEPS: Array<{ key: ProjectOrderStatus; label: string }> = [
  { key: 'placed', label: 'Order Placed' },
  { key: 'reviewed', label: 'Under Review' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'completed', label: 'Completed' },
];

function getStepIndex(status: ProjectOrderStatus): number {
  const idx = STATUS_STEPS.findIndex((s) => s.key === status);
  return idx === -1 ? 1 : idx;
}

interface ProjectStatusBarProps {
  embedded?: boolean;
}

export function ProjectStatusBar({ embedded = false }: ProjectStatusBarProps) {
  const [queryId, setQueryId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ProjectStatusResponse | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryId.trim()) {
      setError('Please enter your Project / Order ID (e.g., Karan@987654).');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await fetchProjectStatus(queryId);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch project status.');
    } finally {
      setLoading(false);
    }
  };

  const activeIndex = result ? getStepIndex(result.status) : -1;

  const card = (
    <Reveal>
      <div className="rounded-3xl border border-white/[0.12] bg-[#080D1B]/75 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#06BBD9]">
                  Live Project Tracker
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Check Your Project Status
                </h2>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Enter your Order ID (format: <span className="font-mono text-white">Name@123456</span>) to view live progress.
                </p>
              </div>
            </div>

            <form onSubmit={handleLookup} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={queryId}
                  onChange={(e) => setQueryId(e.target.value)}
                  placeholder="Enter Project ID (e.g. Karan@987654)"
                  aria-label="Project Order ID"
                  className="w-full rounded-full border border-white/15 bg-[#050505]/90 py-3.5 pl-11 pr-4 text-sm text-white placeholder-white/35 focus:border-[#06BBD9] focus:outline-none focus:ring-1 focus:ring-[#06BBD9]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-visarg-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(8,123,250,0.3)] transition-all hover:shadow-[0_0_32px_rgba(6,187,217,0.45)] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <span>Track Status</span>
                )}
              </button>
            </form>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            {result && (
              <div className="mt-8 rounded-2xl border border-white/[0.1] bg-[#050505]/80 p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#06BBD9]">
                      Order ID: {result.orderId}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {result.projectName}
                    </h3>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      Client: {result.clientName} • {result.serviceRequired} • Payment: {result.paymentOption}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3.5 py-1 font-mono text-xs uppercase tracking-wider ${
                      result.status === 'on_hold'
                        ? 'border border-amber-400/40 bg-amber-500/15 text-amber-300'
                        : 'border border-[#06BBD9]/40 bg-[#06BBD9]/15 text-[#06BBD9]'
                    }`}
                  >
                    {result.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Progress Steps */}
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {STATUS_STEPS.map((step, idx) => {
                    const reached = result.status !== 'on_hold' && idx <= activeIndex;
                    return (
                      <div
                        key={step.key}
                        className={`rounded-xl border p-3.5 transition-colors ${
                          reached
                            ? 'border-[#06BBD9]/50 bg-[#087BFA]/15'
                            : 'border-white/[0.06] bg-white/[0.02]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2
                            className={`h-4 w-4 ${
                              reached ? 'text-[#06BBD9]' : 'text-white/20'
                            }`}
                          />
                          <span
                            className={`text-xs font-semibold ${
                              reached ? 'text-white' : 'text-white/45'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {result.statusNote && (
                  <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                      Studio Update Note
                    </p>
                    <p className="mt-1.5 text-sm text-white/90">{result.statusNote}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>
  );

  if (embedded) {
    return (
      <div id="project-status" className="mt-16 border-t border-white/[0.08] pt-14">
        {card}
      </div>
    );
  }

  return (
    <section
      id="project-status"
      className="relative border-t border-white/[0.06] bg-[#050505]/80 py-16 backdrop-blur-[2px] sm:py-20"
    >
      <SpatialBlock3D tiltIntensity={2} depthShift={10} className="mx-auto max-w-5xl px-5 sm:px-8">
        {card}
      </SpatialBlock3D>
    </section>
  );
}
