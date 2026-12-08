import { contact } from '../../content/contact';

const shown = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/**
 * Print only (DESIGN.md §9): one line under the headline with the email and both profile links,
 * each printed with its address, e.g. "LinkedIn (linkedin.com/in/pushpalatha-n-909841450)".
 * Hidden on screen, where the hero actions and Contact section carry the same links. No phone (BR-R6).
 */
export function PrintContactLine() {
  return (
    <p className="print-contact hidden print:block">
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
      <span aria-hidden="true"> · </span>
      <a href={contact.linkedin}>LinkedIn ({shown(contact.linkedin)})</a>
      <span aria-hidden="true"> · </span>
      <a href={contact.github}>GitHub ({shown(contact.github)})</a>
    </p>
  );
}
