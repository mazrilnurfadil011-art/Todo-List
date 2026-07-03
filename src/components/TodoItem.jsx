import { useState } from "react";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      onEdit(todo.id, trimmed);
    } else {
      setDraft(todo.text);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  return (
    <li className="group flex items-center gap-3 rounded-xl border border-hairline bg-white px-4 py-3 transition hover:border-ink/20 hover:shadow-[0_2px_10px_-4px_rgba(31,42,68,0.15)]">
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? "Tandai belum selesai" : "Tandai selesai"}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
          todo.completed
            ? "border-success bg-success"
            : "border-slate-light bg-white hover:border-ink"
        }`}
      >
        {todo.completed && (
          <svg viewBox="0 0 12 10" className="h-2.5 w-2.5 fill-none stroke-white stroke-[2]">
            <path d="M1 5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {isEditing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") saveEdit();
            if (e.key === "Escape") cancelEdit();
          }}
          onBlur={saveEdit}
          className="flex-1 rounded-lg border border-ink/20 bg-surface px-2 py-1 text-sm text-ink outline-none focus:border-ink"
        />
      ) : (
        <span
          className={`flex-1 text-sm break-words ${
            todo.completed ? "text-slate-light line-through" : "text-ink-soft"
          }`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex shrink-0 items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          aria-label="Edit tugas"
          className="rounded-lg p-1.5 text-slate-light hover:bg-surface hover:text-ink transition"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-[1.6]">
            <path d="M14.2 2.8a1.7 1.7 0 0 1 2.4 2.4L6.5 15.3l-3.2.8.8-3.2 10.1-10.1Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          aria-label="Hapus tugas"
          className="rounded-lg p-1.5 text-slate-light hover:bg-red-50 hover:text-red-500 transition"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-[1.6]">
            <path d="M4 6h12M8 6V4.5A1.5 1.5 0 0 1 9.5 3h1A1.5 1.5 0 0 1 12 4.5V6m2 0-.6 9.4a1.5 1.5 0 0 1-1.5 1.4H8.1a1.5 1.5 0 0 1-1.5-1.4L6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
