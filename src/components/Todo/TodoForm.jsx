import { useState } from "react";

function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    addTodo(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Enter task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 border p-2 rounded"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 rounded"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
