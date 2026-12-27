import { Quote, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { Tilt3DCard } from '@/components/animations/Tilt3DCard';
import { DEFAULT_TEAM_MEMBERS, type TeamMemberItem } from '@/data/team';
import { STUDIO_CONFIG } from '@/lib/env';

export function TeamSection() {
  const [members, setMembers] = useState<TeamMemberItem[]>(DEFAULT_TEAM_MEMBERS);

  useEffect(() => {
    fetch(`${STUDIO_CONFIG.apiBaseUrl}/content/team`)
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { data?: Array<Record<string, unknown>> } | null) => {
        if (!body?.data?.length) return;
        const liveMembers: TeamMemberItem[] = body.data.map((item) => {
          const designation = String(item.designation);
          const lower = designation.toLowerCase();
          let profileUrl: string | undefined;
          if (lower.includes('founder')) {
            profileUrl = 'https://www.linkedin.com/in/karanxprajapatix1/';
          } else if (lower.includes('sketch')) {
            profileUrl = 'https://www.instagram.com/palak__art_/';
          } else if (lower.includes('core') || lower.includes('head')) {
            profileUrl = 'https://www.linkedin.com/in/rohittt02/';
          }
          return {
            id: String(item._id || item.name),
            name: String(item.name),
            designation,
            thought: String(item.thought),
            photoUrl: String(item.photoUrl || ''),
            profileUrl,
            isPlaceholder: false,
          };
        });
        setMembers(liveMembers);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="mt-20 border-t border-white/[0.08] pt-16">
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-visarg-gradient" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
                Leadership &amp; Core Minds
              </span>
            </div>
            <h3 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              The People Behind the Universe.
            </h3>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            Uniting strategic leadership, visual artistry, and core engineering execution.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {members.map((member, index) => (
          <Reveal key={member.id} delay={index * 0.08}>
            <Tilt3DCard
              maxTilt={7}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080D1B]/60 backdrop-blur-xl transition-colors duration-300 hover:border-[#06BBD9]/50 hover:shadow-[0_20px_50px_-18px_rgba(8,123,250,0.35)]"
            >
              {/* Photo Frame */}
              <div className="relative aspect-square w-full overflow-hidden bg-white p-3">
                {member.photoUrl ? (
                  member.profileUrl ? (
                    <a
                      href={member.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${member.name} LinkedIn profile`}
                      className="block h-full w-full cursor-pointer"
                    >
                      <img
                        src={member.photoUrl}
                        alt={`${member.name} — ${member.designation}`}
                        loading="lazy"
                        className="h-full w-full rounded-2xl bg-white object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </a>
                  ) : (
                    <img
                      src={member.photoUrl}
                      alt={`${member.name} — ${member.designation}`}
                      loading="lazy"
                      className="h-full w-full rounded-2xl bg-white object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  )
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_35%,rgba(8,123,250,0.22),transparent_70%)]">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#06BBD9]/40 bg-[#080D1B]/80 text-[#06BBD9]">
                      <User className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                      Photo Slot Ready
                    </span>
                  </div>
                )}

                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#06BBD9] backdrop-blur-md">
                  {member.designation}
                </span>
              </div>

              {/* Name & Thought */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h4 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#06BBD9]">
                    {member.name}
                  </h4>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#087BFA]">
                    {member.designation}
                  </p>
                </div>

                <blockquote className="mt-5 border-t border-white/[0.08] pt-4 text-sm italic leading-relaxed text-[#A1A1AA]">
                  <Quote className="mb-1.5 h-4 w-4 text-[#06BBD9]/70" aria-hidden="true" />
                  &ldquo;{member.thought}&rdquo;
                </blockquote>
              </div>
            </Tilt3DCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
