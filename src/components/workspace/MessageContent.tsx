import { useState, type ReactNode } from 'react';
import {
  Check,
  ChevronDown,
  Code2,
  Copy,
  FileSpreadsheet,
  FileText,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AgentStep, Deliverable } from '../../types';

function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[var(--fg)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          dir="ltr"
          className="px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border)] text-[0.88em] font-mono text-[var(--fg)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const { dict, pushToast } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      pushToast(dict.toasts.copied, 'success');
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      dir="ltr"
      className="my-4 rounded-[20px] hark-panel overflow-hidden"
    >
      <div className="h-10 px-4 border-b border-[var(--border)] flex items-center justify-between gap-3 text-xs text-[var(--muted)] bg-[var(--bg-subtle)]/50">
        <span className="font-mono">{language || 'text'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? dict.chat.copied : dict.chat.copy}</span>
        </button>
      </div>
      <pre className="p-4 text-[13px] font-mono leading-relaxed text-[var(--fg)] overflow-x-auto fteen-scroll">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function RichMarkdown({ content }: { content: string }) {
  if (!content) return null;

  const lines = content.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const buf: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(<CodeBlock key={`code-${i}`} language={lang} code={buf.join('\n')} />);
      continue;
    }

    // Markdown table
    if (
      line.trim().startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|/.test(lines[i + 1].trim())
    ) {
      const parseRow = (row: string) =>
        row
          .trim()
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div
          key={`table-${i}`}
          className="my-4 rounded-[20px] hark-panel overflow-x-auto fteen-scroll"
        >
          <table className="w-full text-sm text-start border-collapse">
            <thead className="bg-[var(--bg-subtle)]/55 text-[var(--muted)]">
              <tr>
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="px-4 py-2.5 text-xs font-medium text-start whitespace-nowrap border-b border-[var(--border)]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--fg-secondary)]">
              {rows.map((r, rIdx) => (
                <tr key={rIdx} className="hover:bg-[var(--surface-hover)]/40 transition-colors">
                  {r.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-2.5 whitespace-nowrap tabular-nums ${
                        cIdx === 0 ? 'font-medium text-[var(--fg)]' : ''
                      }`}
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Heading
    if (line.startsWith('### ')) {
      blocks.push(
        <h3 key={`h3-${i}`} className="mt-5 mb-2 text-[15px] font-semibold text-[var(--fg)]">
          {renderInline(line.slice(4))}
        </h3>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('## ')) {
      blocks.push(
        <h2 key={`h2-${i}`} className="mt-6 mb-2 text-base font-semibold text-[var(--fg)]">
          {renderInline(line.slice(3))}
        </h2>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('# ')) {
      blocks.push(
        <h1 key={`h1-${i}`} className="mt-4 mb-2 text-lg font-semibold text-[var(--fg)]">
          {renderInline(line.slice(2))}
        </h1>,
      );
      i += 1;
      continue;
    }

    // Blockquote (subtle hairline, no thick left bar cliché)
    if (line.startsWith('> ')) {
      blocks.push(
        <div
          key={`q-${i}`}
          className="my-3 px-4 py-3 rounded-[18px] bg-[var(--bg-subtle)]/70 border border-[var(--border)] text-sm text-[var(--fg-secondary)]"
        >
          {renderInline(line.slice(2))}
        </div>,
      );
      i += 1;
      continue;
    }

    // Bullet list
    if (/^[-*]\s/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-3 space-y-1.5 list-disc ps-5 text-[15px] leading-[1.7] text-[var(--fg-secondary)]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-3 space-y-1.5 list-decimal ps-5 text-[15px] leading-[1.7] text-[var(--fg-secondary)]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Paragraph
    blocks.push(
      <p key={`p-${i}`} className="my-2.5 text-[15px] leading-[1.75] text-[var(--fg-secondary)]">
        {renderInline(line)}
      </p>,
    );
    i += 1;
  }

  return <div>{blocks}</div>;
}

export function AgentProgress({
  steps,
  streaming,
}: {
  steps: AgentStep[];
  streaming: boolean;
}) {
  const { dict } = useApp();
  const [open, setOpen] = useState(false);
  const doneCount = steps.filter((s) => s.status === 'done').length;
  const active = streaming || steps.some((s) => s.status === 'active');

  return (
    <div className="mb-3.5 rounded-[20px] hark-panel overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2 font-medium min-w-0">
          {active ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--muted)] shrink-0" />
          ) : (
            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          )}
          <span className="truncate">
            {dict.chat.progressTitle(doneCount, steps.length, active)}
          </span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[var(--muted)] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div className="fteen-collapse" data-open={open ? 'true' : 'false'}>
        <div>
          <div className="px-3.5 pb-3 pt-2 border-t border-[var(--border)] space-y-2.5">
            {steps.map((step) => (
              <div key={step.id} className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2 min-w-0">
                  <span className="mt-0.5 shrink-0">
                    {step.status === 'done' && (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    )}
                    {step.status === 'active' && (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--muted)]" />
                    )}
                    {step.status === 'error' && (
                      <AlertCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    )}
                    {step.status === 'pending' && (
                      <span className="block w-3.5 h-3.5 rounded-full border border-[var(--border-strong)]" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[var(--fg)]">
                      {step.label}
                    </div>
                    <div className="text-[11px] text-[var(--muted)] leading-relaxed">
                      {step.detail}
                    </div>
                  </div>
                </div>
                {step.durationLabel && step.status === 'done' && (
                  <span className="text-[11px] font-mono tabular-nums text-[var(--muted)] shrink-0">
                    {step.durationLabel}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeliverableCards({ deliverables }: { deliverables: Deliverable[] }) {
  const { dict, setActiveDeliverable } = useApp();

  return (
    <div className="mt-4 space-y-2">
      <div className="text-xs font-medium text-[var(--muted)]">
        {dict.chat.deliverablesHeading}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {deliverables.map((item) => {
          const Icon =
            item.kind === 'code'
              ? Code2
              : item.kind === 'table'
                ? FileSpreadsheet
                : FileText;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveDeliverable(item)}
              className="group p-4 rounded-[20px] hark-panel hover:bg-[var(--surface-hover)] text-start flex items-start justify-between gap-3 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <Icon className="w-4 h-4 mt-0.5 text-[var(--muted)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--fg)] truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[var(--muted)] truncate mt-0.5">
                    {item.filename}
                  </div>
                </div>
              </div>
              <span className="text-xs text-[var(--fg-secondary)] group-hover:text-[var(--fg)] shrink-0 whitespace-nowrap">
                {dict.chat.openPreview}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
