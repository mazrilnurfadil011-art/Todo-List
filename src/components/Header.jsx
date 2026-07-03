function Header({ remaining, total }) {
  const done = total - remaining;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <header className="mb-8">
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase mb-2">
        Task Manager
      </p>
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Todo List
        </h1>
        <div className="text-right shrink-0">
          <span className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {remaining}
          </span>
          <span className="block text-[11px] text-slate leading-tight">
            belum selesai
          </span>
        </div>
      </div>

      <div className="mt-4 h-1.5 w-full rounded-full bg-hairline overflow-hidden">
        <div
          className="h-full rounded-full bg-gold transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-light">
        {total === 0
          ? "Belum ada tugas. Tambahkan satu di bawah."
          : `${done} dari ${total} tugas selesai · ${percent}%`}
      </p>
    </header>
  );
}

export default Header;
