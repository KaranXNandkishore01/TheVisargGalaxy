import { Eye, EyeOff, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VisargLogo } from '@/components/common/VisargLogo';
import { usePageMeta } from '@/hooks/usePageMeta';
import { getAdminToken, loginManagement } from '@/services/managementApi';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  usePageMeta(
    'Management Access — The Visarg Galaxy',
    'Restricted studio management portal.'
  );

  useEffect(() => {
    if (getAdminToken()) {
      navigate('/management', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await loginManagement(userId.trim(), password);
      navigate('/management', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center px-5 py-28">
      <div className="w-full max-w-md rounded-3xl border border-white/[0.14] bg-[#080D1B]/75 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-10">
        <div className="flex flex-col items-center text-center">
          <VisargLogo variant="nav" />
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#06BBD9]/30 bg-[#06BBD9]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#06BBD9]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Studio Management</span>
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
            Command Center Login
          </h1>
          <p className="mt-2 text-xs text-[#A1A1AA]">
            Authorized access for offers, orders, projects, and editorial publishing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="mngt-user-id"
              className="block text-xs font-semibold uppercase tracking-[0.15em] text-white/80"
            >
              Management User ID
            </label>
            <input
              id="mngt-user-id"
              type="text"
              autoComplete="username"
              required
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter management user ID"
              className="mt-2 w-full rounded-xl border border-white/15 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-[#06BBD9] focus:outline-none focus:ring-1 focus:ring-[#06BBD9]"
            />
          </div>

          <div>
            <label
              htmlFor="mngt-password"
              className="block text-xs font-semibold uppercase tracking-[0.15em] text-white/80"
            >
              Password
            </label>
            <div className="relative mt-2">
              <input
                id="mngt-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-white/15 bg-[#050505]/90 px-4 py-3 pr-11 text-sm text-white placeholder-white/30 focus:border-[#06BBD9] focus:outline-none focus:ring-1 focus:ring-[#06BBD9]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-visarg-gradient px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_24px_rgba(8,123,250,0.3)] transition-all hover:shadow-[0_0_32px_rgba(6,187,217,0.45)] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Sign In to Dashboard</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
