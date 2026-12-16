import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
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
      ? 'Privacy Policy of The Visarg Galaxy under Indian IT Act 2000 and DPDP Act 2023.'
      : 'Terms and Conditions for using The Visarg Galaxy website and creative technology services.'
  );

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
              Legal Information
            </p>
            <div className="flex items-center gap-2">
              <Link
                to="/privacy"
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  isPrivacy
                    ? 'bg-visarg-gradient text-white'
                    : 'border border-white/15 text-[#A1A1AA] hover:text-white'
                }`}
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  !isPrivacy
                    ? 'bg-visarg-gradient text-white'
                    : 'border border-white/15 text-[#A1A1AA] hover:text-white'
                }`}
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>

          <div className="mt-6 rounded-2xl border border-white/[0.1] bg-[#080D1B]/60 p-5 text-sm text-[#A1A1AA] backdrop-blur-xl">
            <p>
              <strong className="text-white">Effective Date:</strong> December 16, 2026
            </p>
            <p className="mt-1">
              <strong className="text-white">Entity:</strong> The Visarg Galaxy
              (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;)
            </p>
            <p className="mt-1">
              <strong className="text-white">Location:</strong> Swasthya Nagar, Sector A,
              Shukhliya, Indore – 452010, Madhya Pradesh, India
            </p>
          </div>

          {isPrivacy ? (
            <div className="mt-10 space-y-8 border-t border-white/[0.08] pt-8 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              <p>
                The Visarg Galaxy respects your privacy and is committed to protecting the
                personal and business data you share with us. This Privacy Policy explains
                how we collect, use, store, and safeguard your information when you visit
                our website or engage our services in brand identity, graphic design,
                UI/UX design, full-stack software development, Generative AI integration,
                and Agentic Enterprise Management Systems.
              </p>
              <p>
                This policy is drafted in accordance with the Information Technology Act,
                2000, the Information Technology (Reasonable Security Practices and
                Procedures and Sensitive Personal Data or Information) Rules, 2011, and
                the Digital Personal Data Protection Act, 2023 (DPDP Act) of India.
              </p>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  1. Information We Collect
                </h2>
                <p>
                  We collect information necessary to communicate with you, deliver our
                  services, and improve our website:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-white">Contact &amp; Identity Information:</strong>{' '}
                    Full name, business name, email address, phone number, billing
                    address, and project inquiry details submitted through contact forms,
                    email, or discovery calls.
                  </li>
                  <li>
                    <strong className="text-white">Project &amp; Client Data:</strong> Brand
                    assets, technical documentation, credentials, and business data
                    voluntarily shared during active design, web development, or AI
                    integration engagements.
                  </li>
                  <li>
                    <strong className="text-white">Technical &amp; Usage Data:</strong> IP
                    address, browser type, device information, referring URLs, pages
                    visited, and session duration collected automatically via server logs
                    and analytics tools.
                  </li>
                  <li>
                    <strong className="text-white">Cookies &amp; Tracking Technologies:</strong>{' '}
                    Small files stored on your device to remember preferences, maintain
                    site functionality, and analyze website traffic. You may disable
                    cookies through your browser settings, though some site features may
                    be affected.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  2. How We Use Your Information
                </h2>
                <p>We process your information for the following legitimate purposes:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Responding to inquiries, preparing proposals, and managing client onboarding.</li>
                  <li>Delivering, maintaining, and supporting design, software, and AI solutions.</li>
                  <li>Processing invoices, payments, and statutory tax or accounting records.</li>
                  <li>Improving website performance, security, and user experience.</li>
                  <li>
                    Sending service updates, project notifications, or—where you have opted
                    in—agency news and insights.
                  </li>
                  <li>Complying with applicable Indian laws, regulatory requests, and legal obligations.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  3. Third-Party Services &amp; AI Processing
                </h2>
                <p>
                  To deliver modern software and creative workflows, we may use trusted
                  third-party service providers (such as cloud hosting platforms, analytics
                  tools, payment gateways, and AI model APIs).
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    Third-party vendors only access data required to perform their specific
                    functions and are bound by confidentiality and security obligations.
                  </li>
                  <li>
                    For Generative AI and Agentic system projects, client data is
                    processed strictly within the agreed project architecture. We do not
                    use proprietary client data to train public third-party AI models
                    without explicit written consent.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  4. Data Sharing &amp; Disclosure
                </h2>
                <p>
                  We do not sell, rent, or trade your personal information. We may share
                  data only under the following circumstances:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    With vetted subcontractors, cloud providers, or payment processors bound
                    by confidentiality agreements.
                  </li>
                  <li>When required by law, court order, or government authority in India.</li>
                  <li>
                    To protect the rights, property, or safety of The Visarg Galaxy, our
                    clients, or the public.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  5. Data Security &amp; Retention
                </h2>
                <p>
                  We implement industry-standard technical and organizational
                  safeguards—including encrypted connections (HTTPS/TLS), access controls,
                  and secure cloud environments—to protect your data against unauthorized
                  access, alteration, or loss.
                </p>
                <p>
                  We retain personal and project data only for as long as necessary to
                  fulfill the purposes outlined in this policy, complete active
                  engagements, or satisfy legal, tax, and regulatory requirements.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  6. Your Rights
                </h2>
                <p>Under applicable Indian data protection laws, you have the right to:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Request access to the personal data we hold about you.</li>
                  <li>Request correction or updating of inaccurate or incomplete information.</li>
                  <li>
                    Withdraw consent or request erasure of your personal data, subject to
                    legal or contractual retention obligations.
                  </li>
                  <li>Opt out of promotional communications at any time.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  7. Grievance Officer &amp; Contact Details
                </h2>
                <p>
                  In accordance with the Information Technology Act, 2000 and DPDP Act
                  guidelines, if you have questions, data requests, or grievances
                  regarding this Privacy Policy, please contact:
                </p>
                <div className="rounded-2xl border border-white/[0.08] bg-[#080D1B]/50 p-5">
                  <p>
                    <strong className="text-white">Grievance Officer:</strong> Karan Prajapati
                  </p>
                  <p className="mt-1">
                    <strong className="text-white">Company:</strong> The Visarg Galaxy
                  </p>
                  <p className="mt-1">
                    <strong className="text-white">Address:</strong> Swasthya Nagar, Sector A,
                    Shukhliya, 452010 Indore, Madhya Pradesh, India
                  </p>
                  <p className="mt-1">
                    <strong className="text-white">Email:</strong>{' '}
                    <a
                      href="mailto:thevisarggalaxy@gmail.com"
                      className="text-[#06BBD9] underline"
                    >
                      thevisarggalaxy@gmail.com
                    </a>
                  </p>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  8. Changes to This Policy
                </h2>
                <p>
                  We may update this Privacy Policy periodically to reflect changes in our
                  practices or legal requirements. Any updates will be posted on this page
                  with a revised Effective Date.
                </p>
              </section>
            </div>
          ) : (
            <div className="mt-10 space-y-8 border-t border-white/[0.08] pt-8 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              <p>
                By accessing or using this website, or by engaging The Visarg Galaxy for any
                services, you agree to be bound by these Terms and Conditions. If you do
                not agree with any part of these terms, please refrain from using our
                website or services.
              </p>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  1. Scope of Services
                </h2>
                <p>
                  The Visarg Galaxy provides multidisciplinary creative and technology
                  services, including:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Brand Identity, Logo Design, and Graphic Design</li>
                  <li>UI/UX Design and Web Design</li>
                  <li>Full-Stack Web and Software Development</li>
                  <li>Generative AI Integration and Agentic Enterprise Management Systems</li>
                </ul>
                <p>
                  Specific deliverables, timelines, technical specifications, and pricing
                  for client engagements are governed by a separate written Proposal,
                  Statement of Work (SOW), or Service Agreement. In the event of a
                  conflict between these website Terms and a signed SOW, the signed SOW
                  shall prevail for that project.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  2. Website Use &amp; Restrictions
                </h2>
                <p>You agree to use this website solely for lawful purposes. You must not:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    Copy, scrape, reproduce, or redistribute website content, designs, or
                    code without prior written permission.
                  </li>
                  <li>
                    Attempt to gain unauthorized access to our servers, systems, or
                    connected databases.
                  </li>
                  <li>Introduce malware, automated bots, or disruptive traffic to the website.</li>
                  <li>Misrepresent your identity or affiliation when submitting inquiries.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  3. Intellectual Property Rights
                </h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-white">Website &amp; Agency IP:</strong> All
                    content on this website—including text, graphics, logos, UI layouts,
                    case studies, and proprietary code—is the intellectual property of The
                    Visarg Galaxy and is protected under Indian copyright and trademark
                    laws.
                  </li>
                  <li>
                    <strong className="text-white">Client Deliverables:</strong> Upon receipt
                    of full and final payment for a project, ownership of the final
                    agreed-upon deliverables transfers to the client as specified in the
                    project agreement.
                  </li>
                  <li>
                    <strong className="text-white">
                      Pre-Existing &amp; Open-Source Components:
                    </strong>{' '}
                    The Visarg Galaxy retains ownership of its pre-existing frameworks,
                    internal libraries, design systems, and reusable code components,
                    granting the client a non-exclusive license to use them as integrated
                    into the final deliverable. Third-party or open-source software
                    remains governed by its respective licenses.
                  </li>
                  <li>
                    <strong className="text-white">Portfolio Rights:</strong> Unless a
                    separate Non-Disclosure Agreement (NDA) restricts it, The Visarg Galaxy
                    reserves the right to display completed non-confidential work in its
                    portfolio, website, and marketing materials.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  4. Client Responsibilities
                </h2>
                <p>
                  Timely delivery of projects depends on client cooperation. Clients agree
                  to:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    Provide accurate project requirements, content, brand guidelines, and
                    required system access on schedule.
                  </li>
                  <li>
                    Review milestones and provide consolidated feedback within agreed
                    timeframes.
                  </li>
                  <li>
                    Ensure that all materials, media, or data supplied to The Visarg Galaxy
                    do not infringe upon any third-party copyrights, trademarks, or
                    privacy rights.
                  </li>
                  <li>
                    Delays in client feedback or asset delivery may result in corresponding
                    adjustments to project timelines.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  5. Fees, Payments &amp; Refunds
                </h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-white">Payment Schedule:</strong> Project fees,
                    milestone schedules, and applicable taxes (including GST, where
                    applicable) are defined in the project invoice or SOW. Work typically
                    commences upon receipt of the agreed advance deposit.
                  </li>
                  <li>
                    <strong className="text-white">Late Payments:</strong> Overdue invoices
                    may result in a temporary pause of active development, design work, or
                    hosting/deployment handovers until balances are cleared.
                  </li>
                  <li>
                    <strong className="text-white">Refunds:</strong> Because creative design
                    and custom software engineering involve dedicated time and resources,
                    advance deposits and payments for completed milestones are
                    non-refundable once work has commenced, unless otherwise stated in a
                    signed agreement.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  6. AI &amp; Third-Party Technology Disclaimers
                </h2>
                <p>
                  For projects involving Generative AI, machine learning models, or
                  third-party cloud APIs:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    AI outputs are probabilistic in nature. Clients are responsible for
                    reviewing and validating AI-generated outputs before relying on them
                    for critical business, legal, financial, or medical decisions.
                  </li>
                  <li>
                    The Visarg Galaxy is not liable for downtime, pricing changes, rate
                    limits, or policy changes imposed by external third-party platforms
                    (such as cloud providers, payment gateways, or LLM API vendors).
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  7. Confidentiality
                </h2>
                <p>
                  Both parties agree to keep confidential any non-public business,
                  technical, financial, or proprietary information disclosed during
                  discussions or project execution, and not to disclose such information
                  to unauthorized third parties without prior written consent.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  8. Limitation of Liability
                </h2>
                <p>To the maximum extent permitted by applicable Indian law:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    This website and its content are provided on an &ldquo;as-is&rdquo; and
                    &ldquo;as-available&rdquo; basis without warranties of any kind.
                  </li>
                  <li>
                    The Visarg Galaxy shall not be liable for any indirect, incidental,
                    consequential, or special damages—including loss of profits, revenue,
                    data, or business interruption—arising from the use of this website or
                    our services.
                  </li>
                  <li>
                    In any service engagement, our total aggregate liability shall not
                    exceed the total fees actually paid by the client to The Visarg Galaxy
                    for the specific project giving rise to the claim.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  9. Indemnification
                </h2>
                <p>
                  You agree to indemnify and hold harmless The Visarg Galaxy, its founders,
                  employees, and contractors from any claims, damages, or legal expenses
                  arising from your breach of these Terms, misuse of our services, or
                  infringement of third-party rights through materials you provide.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  10. Termination
                </h2>
                <p>
                  Either party may terminate an active service engagement in accordance
                  with the notice period and terms outlined in the project agreement. Upon
                  termination, the client shall pay for all work completed and expenses
                  incurred up to the termination date. We reserve the right to restrict or
                  terminate access to this website for any violation of these Terms.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  11. Governing Law &amp; Jurisdiction
                </h2>
                <p>
                  These Terms and Conditions are governed by and construed in accordance
                  with the laws of India. Any disputes arising out of or relating to this
                  website or our services shall be subject to the exclusive jurisdiction of
                  the competent courts in Indore, Madhya Pradesh, India.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  12. Contact Information
                </h2>
                <p>
                  For questions regarding these Terms and Conditions, please contact:
                </p>
                <div className="rounded-2xl border border-white/[0.08] bg-[#080D1B]/50 p-5">
                  <p>
                    <strong className="text-white">Company:</strong> The Visarg Galaxy
                  </p>
                  <p className="mt-1">
                    <strong className="text-white">Address:</strong> Swasthya Nagar, Sector A,
                    Shukhliya, 452010 Indore, Madhya Pradesh, India
                  </p>
                  <p className="mt-1">
                    <strong className="text-white">Email:</strong>{' '}
                    <a
                      href="mailto:thevisarggalaxy@gmail.com"
                      className="text-[#06BBD9] underline"
                    >
                      thevisarggalaxy@gmail.com
                    </a>
                  </p>
                </div>
              </section>
            </div>
          )}
        </Reveal>
      </div>
    </div>
  );
}
