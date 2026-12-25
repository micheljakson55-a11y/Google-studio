import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileText,
  Image as ImageIcon,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Primitives';
import { Composer } from './Composer';
import {
  AgentProgress,
  DeliverableCards,
  RichMarkdown,
} from './MessageContent';

export function ChatView() {
  const {
    dict,
    readingWidth,
    activeConversation,
    sendMessage,
    retryMessage,
    isStreaming,
    pushToast,
  } = useApp();

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const messages = activeConversation?.messages ?? [];
  const widthClass = readingWidth === 'wide' ? 'max-w-4xl' : 'max-w-[74ch]';

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: isStreaming ? 'auto' : 'smooth' });
  }, [messages.length, isStreaming]);

  const copyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      pushToast(dict.toasts.copied, 'success');
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const starters = [
    {
      title: dict.chat.starter1Title,
      prompt: dict.chat.starter1Prompt,
    },
    {
      title: dict.chat.starter2Title,
      prompt: dict.chat.starter2Prompt,
    },
    {
      title: dict.chat.starter3Title,
      prompt: dict.chat.starter3Prompt,
    },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto fteen-scroll px-4 sm:px-6">
        {messages.length === 0 ? (
          <div className={`mx-auto ${widthClass} min-h-full flex flex-col justify-center py-12 animate-fteen-fade-up`}>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)] text-balance">
              {dict.chat.emptyTitle}
            </h2>
            <p className="mt-2.5 text-[15px] text-[var(--muted)] leading-relaxed max-w-lg">
              {dict.chat.emptySubtitle}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {starters.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => sendMessage(item.prompt)}
                  className="p-5 rounded-[22px] hark-panel hover:bg-[var(--surface-hover)] text-start transition-colors cursor-pointer flex flex-col gap-1.5"
                >
                  <span className="text-sm font-medium text-[var(--fg)]">
                    {item.title}
                  </span>
                  <span className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2">
                    {item.prompt}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={`mx-auto ${widthClass} py-8 space-y-8`}>
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div
                    key={msg.id}
                    className="flex flex-col items-end gap-2 animate-fteen-fade-up"
                  >
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="flex flex-wrap justify-end gap-2 max-w-[85%]">
                        {msg.attachments.map((att) => (
                          <div
                            key={att.id}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--fg-secondary)]"
                          >
                            {att.kind === 'image' && att.previewUrl ? (
                              <img
                                src={att.previewUrl}
                                alt={att.name}
                                className="w-6 h-6 rounded-full object-cover"
                              />
                            ) : att.kind === 'image' ? (
                              <ImageIcon className="w-3.5 h-3.5 text-[var(--muted)]" />
                            ) : (
                              <FileText className="w-3.5 h-3.5 text-[var(--muted)]" />
                            )}
                            <span className="truncate max-w-[160px]">{att.name}</span>
                            <span className="text-[11px] text-[var(--muted)] tabular-nums">
                              {att.sizeLabel}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.content && (
                      <div className="max-w-[88%] sm:max-w-[78%] rounded-[22px] bg-[var(--bg-subtle)] border border-[var(--border)] px-5 py-3 text-[15px] leading-[1.65] text-[var(--fg)] whitespace-pre-wrap">
                        {msg.content}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <article
                  key={msg.id}
                  className="group animate-fteen-fade-up"
                >
                  <div className="mb-2 flex items-center gap-2 text-xs text-[var(--muted)]">
                    <span className="font-semibold text-[var(--fg)]">
                      {dict.chat.assistant}
                    </span>
                    {msg.status === 'streaming' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{dict.chat.streamingLabel}</span>
                      </>
                    )}
                  </div>

                  {msg.steps && msg.steps.length > 0 && (
                    <AgentProgress
                      steps={msg.steps}
                      streaming={msg.status === 'streaming'}
                    />
                  )}

                  {msg.status === 'error' ? (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 flex items-start justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-sm font-medium text-[var(--fg)]">
                            {dict.chat.errorTitle}
                          </div>
                          <p className="mt-1 text-xs text-[var(--muted)]">
                            {msg.errorMessage || dict.chat.errorBody}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => retryMessage(msg.id)}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{dict.chat.retry}</span>
                      </Button>
                    </div>
                  ) : (
                    <>
                      <RichMarkdown content={msg.content} />
                      {msg.status === 'streaming' && (
                        <span
                          className="inline-block w-1.5 h-4 ms-0.5 align-middle rounded-sm bg-[var(--fg)]/70 animate-fteen-skeleton"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}

                  {msg.deliverables && msg.deliverables.length > 0 && (
                    <DeliverableCards deliverables={msg.deliverables} />
                  )}

                  {msg.status === 'complete' && msg.content && (
                    <div className="mt-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                      <button
                        type="button"
                        onClick={() => copyMessage(msg.id, msg.content)}
                        className="h-7 px-2 rounded-md text-xs text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {copiedId === msg.id ? dict.chat.copied : dict.chat.copy}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => retryMessage(msg.id)}
                        className="h-7 px-2 rounded-md text-xs text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{dict.chat.regenerate}</span>
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <Composer />
    </div>
  );
}
