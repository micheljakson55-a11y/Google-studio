import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Primitives';
import { RichMarkdown } from './MessageContent';

export function DeliverableDrawer() {
  const { activeDeliverable, setActiveDeliverable, dict, pushToast } = useApp();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!activeDeliverable) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDeliverable(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeDeliverable, setActiveDeliverable]);

  if (!activeDeliverable) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeDeliverable.content);
      setCopied(true);
      pushToast(dict.toasts.copied, 'success');
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleDownload = () => {
    const blob = new Blob([activeDeliverable.content], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeDeliverable.filename;
    a.click();
    URL.revokeObjectURL(url);
    pushToast(dict.toasts.downloaded, 'success');
  };

  return (
    <div
      className="fixed inset-0 z-40 flex"
      role="dialog"
      aria-modal="true"
      aria-label={activeDeliverable.title}
    >
      <div
        className="absolute inset-0 bg-[var(--scrim)] backdrop-blur-[2px] animate-fteen-fade-in"
        onClick={() => setActiveDeliverable(null)}
      />

      <aside className="relative z-10 w-full max-w-xl h-full hark-panel-glass md:rounded-s-[28px] flex flex-col animate-fteen-fade-in ms-auto overflow-hidden">
        <div className="h-16 px-6 border-b border-[var(--border)] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-[var(--fg)] truncate">
              {activeDeliverable.title}
            </h2>
            <p className="text-xs font-mono text-[var(--muted)] truncate" dir="ltr">
              {activeDeliverable.filename}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveDeliverable(null)}
            aria-label={dict.chat.closePreview}
            className="h-8 w-8 rounded-full inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-[var(--border)] flex items-center gap-2 shrink-0 bg-[var(--bg-subtle)]/40">
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? dict.chat.copied : dict.chat.copy}</span>
          </Button>
          <Button variant="primary" size="sm" onClick={handleDownload}>
            <Download className="w-3.5 h-3.5" />
            <span>{dict.chat.download}</span>
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto fteen-scroll p-6">
          {activeDeliverable.kind === 'code' ? (
            <pre
              dir="ltr"
              className="rounded-[20px] hark-panel p-5 text-[13px] font-mono leading-relaxed text-[var(--fg)] overflow-x-auto"
            >
              <code>{activeDeliverable.content}</code>
            </pre>
          ) : (
            <RichMarkdown content={activeDeliverable.content} />
          )}
        </div>
      </aside>
    </div>
  );
}
