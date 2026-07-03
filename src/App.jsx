import { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Footer from "./components/Footer";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Pelajari React Hooks", completed: true },
    { id: 2, text: "Styling dengan Tailwind CSS", completed: false },
    { id: 3, text: "Kumpulkan tugas praktikum", completed: false },
  ]);

  const remaining = todos.filter((t) => !t.completed).length;

  useEffect(() => {
    document.title =
      remaining > 0 ? `(${remaining}) Todo List` : "Todo List";
  }, [remaining]);

  const addTodo = (text) => {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  return (
    <div className="min-h-screen w-full bg-white">
      <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-5 py-10 sm:py-16">
        <div className="rounded-2xl border border-hairline bg-white p-6 sm:p-8 shadow-[0_20px_50px_-25px_rgba(31,42,68,0.25)]">
          <Header remaining={remaining} total={todos.length} />
          <TodoInput onAdd={addTodo} />
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default App;
