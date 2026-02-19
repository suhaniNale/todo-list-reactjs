function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <li className="flex justify-between items-center mb-2 border-b pb-2">
      <span
        onClick={() => toggleComplete(todo.id)}
        className={`cursor-pointer ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
