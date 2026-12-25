import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  FileText,
  Folder,
  Image as ImageIcon,
  Paperclip,
  Square,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Attachment } from '../../types';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function Composer() {
  const {
    dict,
    readingWidth,
    isStreaming,
    sendMessage,
    stopStreaming,
    projects,
    activeConversation,
    assignConversationProject,
  } = useApp();

  const [draft, setDraft] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    activeConversation?.projectId ?? null,
  );
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setSelectedProjectId(activeConversation?.projectId ?? null);
  }, [activeConversation?.id, activeConversation?.projectId]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [draft]);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const next: Attachment[] = [];
    Array.from(files).forEach((file) => {
      const isImage = file.type.startsWith('image/');
      const isData = /\.(csv|json|xlsx?)$/i.test(file.name);
      next.push({
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        sizeLabel: formatBytes(file.size),
        kind: isImage ? 'image' : isData ? 'data' : 'document',
        previewUrl: isImage ? URL.createObjectURL(file) : undefined,
      });
    });
    setAttachments((prev) => [...prev, ...next]);
    if (fileRef.current) fileRef.current.value = '';
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((a) => a.id !== id);
    });
  };

  const submit = () => {
    if (isStreaming) return;
    if (!draft.trim() && attachments.length === 0) return;
    sendMessage(draft, attachments, selectedProjectId);
    setDraft('');
    setAttachments([]);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const widthClass = readingWidth === 'wide' ? 'max-w-4xl' : 'max-w-[74ch]';
  const canSend = draft.trim().length > 0 || attachments.length > 0;

  return (
    <div className="px-3 sm:px-5 pt-2 pb-4 sm:pb-5 shrink-0">
      <div className={`mx-auto ${widthClass}`}>
        <div className="hark-dock rounded-[26px] transition-[border-color,box-shadow] focus-within:border-[var(--fg)]/30">
          {/* Attachment previews */}
          {attachments.length > 0 && (
            <div className="px-4 pt-3 flex flex-wrap gap-2">
              {attachments.map((att) => (
                <div
                  key={att.id}
                  className="inline-flex items-center gap-2 ps-2.5 pe-1.5 py-1.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-xs text-[var(--fg)] max-w-[220px]"
                >
                  {att.kind === 'image' ? (
                    <ImageIcon className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
                  ) : (
                    <FileText className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
                  )}
                  <span className="truncate">{att.name}</span>
                  <span className="text-[11px] text-[var(--muted)] tabular-nums shrink-0">
                    {att.sizeLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(att.id)}
                    aria-label={dict.chat.removeAttachment}
                    className="h-5 w-5 rounded-full inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Input */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder={dict.chat.placeholder}
            className="w-full px-5 pt-3.5 pb-1.5 bg-transparent text-[15px] leading-relaxed text-[var(--fg)] placeholder:text-[var(--muted)] resize-none focus:outline-none max-h-[180px] fteen-scroll"
          />

          {/* Controls row */}
          <div className="px-2.5 pb-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 min-w-0">
              <input
                ref={fileRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-label={dict.chat.attach}
                title={dict.chat.attach}
                className="h-9 w-9 rounded-full inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer shrink-0"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              {projects.length > 0 && (
                <div className="relative flex items-center">
                  <Folder className="w-3.5 h-3.5 text-[var(--muted)] pointer-events-none absolute start-2.5" />
                  <select
                    value={selectedProjectId ?? ''}
                    onChange={(e) => {
                      const next = e.target.value || null;
                      setSelectedProjectId(next);
                      if (activeConversation) {
                        assignConversationProject(activeConversation.id, next);
                      }
                    }}
                    aria-label={dict.workspace.assignProject}
                    className="h-9 ps-8 pe-3 rounded-full bg-transparent hover:bg-[var(--surface-hover)] text-xs text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer focus:outline-none max-w-[170px] truncate"
                  >
                    <option value="" className="bg-[var(--surface)] text-[var(--fg)]">
                      {dict.workspace.noProject}
                    </option>
                    {projects.map((p) => (
                      <option
                        key={p.id}
                        value={p.id}
                        className="bg-[var(--surface)] text-[var(--fg)]"
                      >
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {isStreaming ? (
              <button
                type="button"
                onClick={stopStreaming}
                aria-label={dict.chat.stop}
                className="h-9 px-4 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] hover:bg-[var(--primary-hover)] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>{dict.chat.stop}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={!canSend}
                aria-label={dict.chat.send}
                className="h-9 w-9 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] hover:bg-[var(--primary-hover)] disabled:opacity-30 disabled:cursor-not-allowed inline-flex items-center justify-center transition-[background-color,opacity,transform] active:scale-[0.95] cursor-pointer shrink-0"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
