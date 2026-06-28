function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
  editTodo,
}) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex justify-between items-center">

      <div className="flex items-center gap-3">

        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />

        <span
          className={
            todo.completed
              ? "line-through text-gray-400"
              : "font-medium"
          }
        >
          {todo.text}
        </span>

      </div>

      <div className="space-x-2">

        <button
          onClick={() => editTodo(todo.id)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Hapus
        </button>

      </div>

    </div>
  );
}

export default TodoItem;