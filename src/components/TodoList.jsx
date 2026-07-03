import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-hairline bg-surface px-4 py-10 text-center">
        <p className="text-sm text-slate">Daftar tugas kosong.</p>
        <p className="text-xs text-slate-light mt-1">
          Semua beres, atau saatnya menambahkan yang baru.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
