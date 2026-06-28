import { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Belajar React",
      completed: false,
    },
    {
      id: 2,
      text: "Belajar Tailwind CSS",
      completed: true,
    },
  ]);

  const [input, setInput] = useState("");

  useEffect(() => {
    document.title = `Todo (${todos.filter(todo => !todo.completed).length})`;
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const editTodo = (id) => {
    const newText = prompt("Edit Todo");

    if (!newText) return;

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  const remaining = todos.filter(todo => !todo.completed).length;

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="max-w-2xl mx-auto p-6">

        <Header />

        <div className="flex gap-2 mb-5">

          <input
            type="text"
            placeholder="Masukkan Todo..."
            className="flex-1 border rounded-lg p-3"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            onClick={addTodo}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg"
          >
            Tambah
          </button>

        </div>

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
          editTodo={editTodo}
        />

        <div className="mt-5 bg-white rounded-lg shadow p-4 text-center font-semibold">

          Todo belum selesai : {remaining}

        </div>

      </div>

    </div>
  );
}

export default App;