import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { GLOSSARY, type GlossaryKey } from '../glossary';

export function GlossaryTerm({ term, label = term }: { term: GlossaryKey; label?: string }) {
  const { title, description } = GLOSSARY[term];
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const show = () => {
    cancelClose();
    setOpen(true);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      if (!triggerRef.current?.matches(':focus-visible')) setOpen(false);
    }, 140);
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useLayoutEffect(() => {
    const trigger = triggerRef.current;
    const tooltip = tooltipRef.current;
    if (!open || !trigger || !tooltip) return;

    tooltip.style.visibility = '';
    tooltip.showPopover();
    const dismiss = () => setOpen(false);
    const position = () => {
      const anchor = trigger.getBoundingClientRect();
      const { width, height } = tooltip.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const margin = 8;
      const gap = 5;
      const left = Math.max(margin, Math.min(
        anchor.left + (anchor.width - width) / 2,
        clientWidth - width - margin,
      ));
      const preferredTop = anchor.bottom + gap + height <= clientHeight - margin
        ? anchor.bottom + gap
        : anchor.top - height - gap;
      const top = Math.max(margin, Math.min(preferredTop, clientHeight - height - margin));
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    };
    position();

    const onOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!trigger.contains(target) && !tooltip.contains(target)) dismiss();
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      dismiss();
    };
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        tooltip.style.visibility = '';
      } else if (document.activeElement === trigger) {
        // Focusing a cell can scroll both the page and its table. Keep the
        // tooltip active while the browser brings the focused cell into view.
        tooltip.style.visibility = 'hidden';
      } else {
        dismiss();
      }
    });
    visibility.observe(trigger);
    document.addEventListener('keydown', onEscape, true);
    document.addEventListener('pointerdown', onOutside, true);
    window.addEventListener('scroll', position, true);
    window.addEventListener('resize', position);
    return () => {
      visibility.disconnect();
      tooltip.hidePopover();
      document.removeEventListener('keydown', onEscape, true);
      document.removeEventListener('pointerdown', onOutside, true);
      window.removeEventListener('scroll', position, true);
      window.removeEventListener('resize', position);
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="glossary-term"
        aria-describedby={id}
        onFocus={show}
        onBlur={() => {
          cancelClose();
          setOpen(false);
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') show();
        }}
        onPointerLeave={scheduleClose}
        onClick={(event) => {
          event.stopPropagation();
          show();
        }}
      >
        {label}
      </button>
      <span
        ref={tooltipRef}
        id={id}
        popover="manual"
        role="tooltip"
        className="glossary-tooltip"
        onPointerEnter={cancelClose}
        onPointerLeave={scheduleClose}
      >
        <strong className="mb-1 block text-emerald-300">{title}</strong>
        {description}
      </span>
    </>
  );
}

const terms = (Object.keys(GLOSSARY) as GlossaryKey[])
  .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  .join('|');
const termPattern = new RegExp(`(?<![\\p{L}\\p{N}])(${terms})(?![\\p{L}\\p{N}])`, 'u');

/** Renders marked terms in UI copy. Keep outside links, labels and buttons. */
export function GlossaryText({ children }: { children: string }) {
  return children.split(termPattern).map((part, index) =>
    index % 2 === 1 ? <GlossaryTerm key={index} term={part as GlossaryKey} /> : part,
  );
}

export function GlossaryDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-800"
      >
        <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
        Glossário
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl backdrop:bg-slate-950/80"
      >
        <header className="sticky top-0 flex items-start justify-between gap-4 border-b border-slate-800 bg-slate-900 px-5 py-4">
          <div>
            <h2 id={headingId} className="text-base font-bold">Glossário da simulação</h2>
            <p className="mt-1 text-xs text-slate-400">
              Na tela, passe o mouse sobre os termos sublinhados, navegue até eles com Tab ou toque para ver a definição.
            </p>
          </div>
          <button
            type="button"
            aria-label="Fechar glossário"
            onClick={() => dialogRef.current?.close()}
            className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-300 hover:bg-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </header>
        <dl className="divide-y divide-slate-800 px-5">
          {Object.entries(GLOSSARY).map(([term, { title, description }]) => (
            <div key={term} className="py-3">
              <dt className="text-sm font-semibold"><span className="text-emerald-300">{term}</span> — {title}</dt>
              <dd className="mt-1 text-sm text-slate-300">{description}</dd>
            </div>
          ))}
        </dl>
      </dialog>
    </>
  );
}
