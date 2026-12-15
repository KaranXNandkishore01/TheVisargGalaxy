import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VisargLogo } from '@/components/common/VisargLogo';
import { SERVICE_PILLARS } from '@/data/services';
import { STUDIO_CONFIG } from '@/lib/env';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/the.visarg',
    icon: '/assets/instagram.png',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/107143200/',
    icon: '/assets/Linkedin.png',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61590443943198&sk=directory_intro',
    icon: '/assets/Facebook.png',
  },
  {
    name: 'WhatsApp Channel',
    href: 'https://www.whatsapp.com/channel/0029Vb7X22B0lwgt6Isch93q',
    icon: '/assets/whatsapp.png',
  },
  {
    name: 'Behance',
    href: 'https://www.behance.net/karanprajapati50',
    icon: '/assets/behance.png',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@dayafterdesk',
    icon: '/assets/Youtube.png',
  },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050505]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#087BFA]/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-4">
              <VisargLogo variant="footer" />
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-white">
                  {STUDIO_CONFIG.brandName}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#06BBD9]">
                  Creative Technology Studio
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              {STUDIO_CONFIG.tagline} A multidisciplinary creative design and technology
              studio uniting visual storytelling, brand identity, software engineering, and
              generative AI.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-all hover:border-[#06BBD9]/60 hover:bg-white/[0.07]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#06BBD9]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A1A1AA]">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/work" className="transition-colors hover:text-white">
                  Work
                </Link>
              </li>
              <li>
                <Link to="/insights" className="transition-colors hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              Capabilities
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A1A1AA]">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    to={`/services#${pillar.id}`}
                    className="transition-colors hover:text-white"
                  >
                    {pillar.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              Connect
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A1A1AA]">
              <li>
                <a
                  href={`mailto:${STUDIO_CONFIG.contactEmail}`}
                  className="break-all transition-colors hover:text-[#06BBD9]"
                >
                  {STUDIO_CONFIG.contactEmail}
                </a>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Project Inquiry
                </Link>
              </li>
            </ul>
            <div className="mt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                Follow Us
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`The Visarg Galaxy on ${social.name}`}
                    title={social.name}
                    className="group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#06BBD9]/60 hover:bg-white/[0.1] hover:shadow-[0_6px_20px_rgba(6,187,217,0.28)]"
                  >
                    <img
                      src={social.icon}
                      alt={social.name}
                      loading="lazy"
                      className="h-5 w-5 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {STUDIO_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
