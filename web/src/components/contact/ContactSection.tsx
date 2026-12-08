import { contact } from '../../content/contact';
import { fullName, profile } from '../../content/profile';
import { SectionHeader } from '../layout/SectionHeader';
import { ActionLink } from '../ui/ActionLink';
import { Reveal } from '../ui/Reveal';
import { CopyEmail } from './CopyEmail';
import { PrintButton } from '../print/PrintButton';

/**
 * STORY-002 Contact section (PRD FR9, DESIGN.md §12D): name, role headline, email with
 * Copy, LinkedIn and GitHub. No availability statement (BR-R10). No phone (BR-R6).
 */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
        <SectionHeader index="06" label="Contact" title="Contact" titleId="contact-title" />
        <Reveal className="contact-panel print-plain relative isolate overflow-hidden rounded-card bg-ink-900 p-6 shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-10 lg:p-14">
          <div aria-hidden="true" className="contact-floor absolute inset-x-0 bottom-0 -z-10 h-2/3" />
          <div aria-hidden="true" className="accent-glow absolute -right-40 -top-56 -z-10 size-[620px] rounded-full" />
          <p className="text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-tight tracking-[-0.03em] text-white">{fullName}</p>
          <ul aria-label="Professional roles" className="roles mt-2 text-fg-muted sm:flex sm:flex-wrap">
            {profile.roles.map((role, i) => (
              <li key={role}>
                {role}
                {i < profile.roles.length - 1 && (
                  <span aria-hidden="true" className="roles__sep mx-[0.55em] hidden text-accent sm:inline">|</span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-2">
            <p className="eyebrow text-fg-dim">Email</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                id="contact-email"
                href={`mailto:${contact.email}`}
                className="link-underline break-all text-[clamp(1.25rem,3vw,2rem)] font-semibold tracking-[-0.01em] text-white"
              >
                {contact.email}
              </a>
              <CopyEmail email={contact.email} targetId="contact-email" />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <ActionLink href={contact.linkedin} external>LinkedIn</ActionLink>
            <ActionLink href={contact.github} external>GitHub</ActionLink>
            <PrintButton />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
