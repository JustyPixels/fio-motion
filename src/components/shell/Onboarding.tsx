import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, BookOpen, Check, ChevronLeft, Heart, Sparkles, X } from 'lucide-react';
import { t, tr } from '../../i18n';
import { Dialog } from './Dialog';
import type { StudioMode } from './Chrome';

export function WhatsNewDialog({ version, onClose, onTour, onChangelog }: { version: string; onClose: () => void; onTour: () => void; onChangelog: () => void }) {
  return <Dialog title={t('What’s new in 1.0')} subtitle={`Fio Motion ${version}`} onClose={onClose} className="whats-new-dialog" footer={<><button className="text-button" onClick={onChangelog}>{t('Full changelog')}</button><button className="secondary-button" onClick={onClose}>{t('Skip')}</button><button className="primary-button" onClick={onTour}>{t('Take the studio tour')}<ArrowRight size={15}/></button></>}>
    <div className="whats-new-hero"><Sparkles size={30}/><div><h3>{t('A clearer studio, built around your work.')}</h3><p>{t('The same animation tools, now with one consistent place for every task.')}</p></div></div>
    <div className="whats-new-list">
      <section><strong>{t('One unified studio')}</strong><p>{t('Rig, Animate and Assemble now share one clear navigation model, consistent panels and labeled controls.')}</p></section>
      <section><strong>{t('Better PSD and layer workflows')}</strong><p>{t('Photoshop stacking, folders and duplicate artwork stay organized, with safer group dragging and replacement.')}</p></section>
      <section><strong>{t('Guidance whenever you need it')}</strong><p>{t('A new navigation tour explains what changed. The updated beginner guide and Humanoid assistant are here too.')}</p></section>
      <section className="support-note"><Heart size={16}/><p>{t('Fio Motion is free. If it helps your work, you can support its creator on Ko-fi from the small Support link in the footer.')}</p></section>
    </div>
  </Dialog>;
}

const steps: { target: string; title: string; body: string; mode?: StudioMode }[] = [
  { target: 'modes', title: 'One studio, three clear tasks', body: 'Move between Rig, Animate and Assemble here. The navigation stays in the same place, and each mode keeps the same overall layout.' },
  { target: 'resources', mode: 'rig', title: 'Your building blocks', body: 'Layers, motion clips, characters and shots live in the resource panel. Switch categories without losing your current selection.' },
  { target: 'stage', mode: 'animate', title: 'Your canvas stays central', body: 'Select artwork, pose controls and preview the result. Zoom, fit and overlay controls are grouped around the canvas.' },
  { target: 'inspector', mode: 'animate', title: 'Properties with context', body: 'The Inspector changes with your selection. Choose a layer, pin, bone, shot or audio clip to see only its relevant settings.' },
  { target: 'timeline', mode: 'animate', title: 'Time, under control', body: 'Play, add keys, edit curves and arrange shots or audio. Labeled transport and editing controls make the next action easier to find.' },
  { target: 'help', title: 'Guidance whenever you need it', body: 'Open the beginner guide, this navigation tour and the version changelog from Help. You never need to remember a tour is finished.' },
  { target: 'export', mode: 'assemble', title: 'From project to finished file', body: 'Export opens a clear summary of format, dimensions, range and output settings, with render progress in the same dialog.' },
];

export function StudioTour({ onComplete, onMode }: { onComplete: () => void; onMode: (mode: StudioMode) => void }) {
  const [index, setIndex] = useState(0), [position, setPosition] = useState<CSSProperties>({}), ref = useRef<HTMLElement>(null), completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  useEffect(() => { const mode = steps[index].mode; if (mode) onMode(mode); }, [index, onMode]);
  useLayoutEffect(() => {
    const step = steps[index], target = document.querySelector(`[data-tour="${step.target}"]`) as HTMLElement | null;
    function place() {
      if (!target) return;
      const rect = target.getBoundingClientRect(), width = Math.min(390, innerWidth - 32), left = Math.max(16, Math.min(innerWidth - width - 16, rect.left + rect.width / 2 - width / 2)), top = Math.max(16, Math.min(innerHeight - 245, rect.bottom + 14));
      setPosition({ left, top, width });
    }
    document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));
    target?.classList.add('tour-highlight');
    place();
    window.addEventListener('resize', place);
    return () => { target?.classList.remove('tour-highlight'); window.removeEventListener('resize', place); };
  }, [index]);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null, dialog = ref.current;
    const focusable = () => [...(dialog?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])];
    focusable().at(-1)?.focus();
    function keydown(event: KeyboardEvent) {
      if (event.key === 'Escape') { event.stopPropagation(); completeRef.current(); return; }
      if (event.key !== 'Tab') return;
      const items = focusable(); if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', keydown, true);
    return () => { document.removeEventListener('keydown', keydown, true); previous?.focus?.(); };
  }, []);
  const step = steps[index];
  return <section ref={ref} className="studio-tour" style={position} role="dialog" aria-modal="true" aria-labelledby="tour-title" aria-describedby="tour-description">
    <header><span>{t('Studio tour')} · {index + 1}/{steps.length}</span><button className="icon-button" aria-label={t('Cancel')} onClick={onComplete}><X size={16}/></button></header>
    <div className="tour-content"><span className="eyebrow"><BookOpen size={14}/>{t('NEW NAVIGATION')}</span><h2 id="tour-title">{tr(step.title)}</h2><p id="tour-description">{tr(step.body)}</p></div>
    <footer><button className="text-button" disabled={!index} onClick={() => setIndex(value => value - 1)}><ChevronLeft size={14}/>{t('Back')}</button><button className="text-button" onClick={onComplete}>{t('Skip')}</button><button className="primary-button" onClick={() => index === steps.length - 1 ? onComplete() : setIndex(value => value + 1)}>{index === steps.length - 1 ? <><Check size={14}/>{t('Done')}</> : <>{t('Next')}<ArrowRight size={14}/></>}</button></footer>
  </section>;
}
