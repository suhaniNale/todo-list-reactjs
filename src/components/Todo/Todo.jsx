import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import TodoFilter from "./TodoFilter";
import useLocalStorage from "../../hooks/useLocalStorage";
import { filterTodos } from "../../utils/helpers";

function Todo() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const filteredTodos = filterTodos(todos, filter);

  return (
    <div className="bg-white p-6 rounded shadow w-[400px]">
      <h1 className="text-2xl font-bold text-center mb-4">
         Todo
      </h1>

      <TodoForm addTodo={addTodo} />
      <TodoFilter filter={filter} setFilter={setFilter} />

      <ul className="mt-4">
        {filteredTodos.length === 0 ? (
          <p className="text-center text-gray-400">
            No tasks found
          </p>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              toggleComplete={toggleComplete}
            />
          ))
        )}
      </ul>
    </div>
  );
}

export default Todo;
