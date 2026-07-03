import { useState } from "react";

function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis tugas baru..."
        className="flex-1 rounded-xl border border-hairline bg-surface px-4 py-3 text-sm text-ink placeholder:text-slate-light outline-none transition focus:border-ink focus:bg-white focus:ring-2 focus:ring-ink/10"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-30"
      >
        Tambah
      </button>
    </form>
  );
}

export default TodoInput;
