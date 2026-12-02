import type { ReactNode } from 'react';
import { ArrowUpRight, BookOpen, Check, ChevronDown, Film, FolderOpen, Heart, Pin, Redo2, Search, Settings2, ShieldCheck, Sparkles, Undo2 } from 'lucide-react';
import { t, tr } from '../../i18n';

export type StudioMode = 'rig' | 'animate' | 'assemble';

export function StudioHeader({ version, projectName, dirty, savedAt, canUndo, canRedo, onFile, onHome, onPreferences, onHelp, onCommands, onUndo, onRedo, onExport }: { version: string; projectName: string; dirty: boolean; savedAt: string; canUndo: boolean; canRedo: boolean; onFile: () => void; onHome: () => void; onPreferences: () => void; onHelp: () => void; onCommands: () => void; onUndo: () => void; onRedo: () => void; onExport: () => void }) {
  return <header className="app-header">
    <button className="brand" onClick={onHome} title={t('Start creating')}><span className="brand-mark"><img src="./icon.png" alt="" width="32" height="32"/></span><strong>Fio <span>Motion</span></strong><span className="version-badge">{version}</span></button>
    <button className="header-project" onClick={onFile}><span className="project-name">{projectName}<ChevronDown size={13}/></span><span className="project-state">{dirty ? <><i className="unsaved-dot"/>{tr('Unsaved changes')}</> : <><Check size={12}/>{savedAt || tr('Sample project')}</>}</span></button>
    <div className="header-actions">
      <button className="icon-button" title={t('Start creating')} aria-label={t('Start creating')} onClick={onHome}><FolderOpen size={17}/></button>
      <button className="icon-button" title={t('Preferences')} aria-label={t('Preferences')} onClick={onPreferences}><Settings2 size={17}/></button>
      <span className="toolbar-separator"/>
      <button className="icon-button" title={tr('Undo · Ctrl Z')} aria-label={tr('Undo · Ctrl Z')} disabled={!canUndo} onClick={onUndo}><Undo2 size={17}/></button>
      <button className="icon-button" title={tr('Redo · Ctrl Shift Z')} aria-label={tr('Redo · Ctrl Shift Z')} disabled={!canRedo} onClick={onRedo}><Redo2 size={17}/></button>
      <button className="command-button" onClick={onCommands}><Search size={15}/><span>{tr('Find a command')}</span><kbd>Ctrl K</kbd></button>
      <button className="secondary-button" onClick={onHelp} data-tour="help"><BookOpen size={15}/><span>{tr('Learn')}</span></button>
      <button className="primary-button export-button" onClick={onExport} data-tour="export"><ArrowUpRight size={16}/><span>{tr('Export')}</span></button>
    </div>
  </header>;
}

export function ModeNavigation({ mode, onChange }: { mode: StudioMode; onChange: (mode: StudioMode) => void }) {
  const modes = [['rig', Pin], ['animate', Sparkles], ['assemble', Film]] as const;
  return <nav className="mode-navigation" aria-label={t('Workspaces')} data-tour="modes">{modes.map(([value, Icon], index) => <button key={value} className={mode === value ? 'selected' : ''} aria-current={mode === value ? 'page' : undefined} onClick={() => onChange(value)}><Icon size={17}/><span>{tr(value[0].toUpperCase() + value.slice(1))}</span><kbd>{index + 1}</kbd></button>)}</nav>;
}

export function PanelHeader({ title, detail, actions }: { title: string; detail?: string; actions?: ReactNode }) {
  return <div className="panel-header"><div><strong>{title}</strong>{detail && <span>{detail}</span>}</div>{actions && <div className="panel-actions">{actions}</div>}</div>;
}

export function StatusBar({ version, busy, savedAt, rendering, onSupport }: { version: string; busy: string; savedAt: string; rendering: boolean; onSupport: () => void }) {
  return <footer className="app-status"><span className="status-message"><ShieldCheck size={13}/>{busy || tr('Everything stays on your computer')}</span><span className="status-right">{rendering ? <><i className="status-dot"/>{tr('Rendering in background')}</> : savedAt && <><Check size={12}/>{savedAt}</>}<span className="version-label">Fio Motion · {version}</span><button className="support-link" onClick={onSupport} title={t('Support on Ko-fi')}><Heart size={11}/>{t('Support')}</button></span></footer>;
}
