import { fullName } from '../../content/profile';
import { PrintButton } from '../print/PrintButton';

// Footer: name and "Back to top" (STORY-007 AC5). "Print / Save as PDF" (STORY-008).
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-8 font-mono text-[0.8125rem] text-fg-muted sm:px-8 lg:px-14">
        <p>{fullName}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <PrintButton />
          <a href="#top" className="print-hide rounded text-fg-muted underline-offset-4 transition-colors duration-hover hover:text-fg hover:underline">
          Back to top
        </a>
        </div>
      </div>
    </footer>
  );
}
