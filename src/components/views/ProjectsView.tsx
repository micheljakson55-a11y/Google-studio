import { useMemo, useState } from 'react';
import { Folder, Pencil, Plus, Search, Trash2, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Project } from '../../types';
import { Button, ConfirmDialog, EmptyState, Modal } from '../ui/Primitives';

export function ProjectsView() {
  const {
    dict,
    projects,
    conversations,
    saveProject,
    deleteProject,
    startNewConversation,
    setActiveProjectFilter,
    setWorkspaceRoute,
  } = useApp();

  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [projects, query]);

  const openCreate = () => {
    setEditing(null);
    setName('');
    setDescription('');
    setInstructions('');
    setModalOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditing(project);
    setName(project.name);
    setDescription(project.description);
    setInstructions(project.instructions);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    saveProject({
      id: editing?.id,
      name: name.trim(),
      description: description.trim(),
      instructions: instructions.trim(),
    });
    setModalOpen(false);
  };

  return (
    <div className="flex-1 overflow-y-auto fteen-scroll px-4 sm:px-8 py-8">
      <div className="max-w-4xl mx-auto space-y-6 animate-fteen-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)]">
              {dict.projects.title}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {dict.projects.subtitle}
            </p>
          </div>
          <Button variant="primary" size="md" onClick={openCreate}>
            <Plus className="w-4 h-4" />
            <span>{dict.projects.newProject}</span>
          </Button>
        </div>

        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-[var(--muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.projects.searchPlaceholder}
            className="w-full h-10 ps-9 pe-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <EmptyState
              icon={<Folder className="w-5 h-5" />}
              title={dict.projects.emptyTitle}
              body={dict.projects.emptyBody}
              action={
                <Button variant="primary" size="sm" onClick={openCreate}>
                  <Plus className="w-4 h-4" />
                  <span>{dict.projects.newProject}</span>
                </Button>
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((project) => {
              const count = conversations.filter(
                (c) => c.projectId === project.id,
              ).length;
              return (
                <div
                  key={project.id}
                  className="p-6 rounded-[24px] hark-panel flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[var(--fg)] truncate">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--muted)] leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEdit(project)}
                        aria-label={dict.projects.editProject}
                        className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(project)}
                        aria-label={dict.projects.deleteProject}
                        className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {project.instructions && (
                    <p className="text-xs text-[var(--fg-secondary)] leading-relaxed line-clamp-2 border-t border-[var(--border)] pt-3">
                      {project.instructions}
                    </p>
                  )}

                  <div className="mt-auto pt-2 flex items-center justify-between gap-3 text-xs">
                    <span className="text-[var(--muted)] tabular-nums">
                      {dict.workspace.conversationsCount(count)}
                    </span>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setActiveProjectFilter(project.id);
                          setWorkspaceRoute('history');
                        }}
                      >
                        {dict.projects.openThreads}
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => startNewConversation(project.id)}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{dict.projects.startThread}</span>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? dict.projects.editProject : dict.projects.newProject}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[var(--fg-secondary)]">
              {dict.projects.nameLabel}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={dict.projects.namePlaceholder}
              className="w-full h-10 px-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[var(--fg-secondary)]">
              {dict.projects.descLabel}
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={dict.projects.descPlaceholder}
              className="w-full h-10 px-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[var(--fg-secondary)]">
              {dict.projects.instructionsLabel}
            </label>
            <textarea
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder={dict.projects.instructionsPlaceholder}
              className="w-full px-3 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] focus:border-[var(--border-strong)] focus:outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>
              {dict.chat.cancel}
            </Button>
            <Button variant="primary" size="sm" type="submit">
              {dict.chat.save}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) deleteProject(deleting.id);
        }}
        title={dict.projects.deleteConfirmTitle}
        body={dict.projects.deleteConfirmBody}
        confirmLabel={dict.chat.delete}
        cancelLabel={dict.chat.cancel}
      />
    </div>
  );
}
