function TodoFilter({ filter, setFilter }) {
  return (
    <div className="flex justify-between mt-4">
      <button
        onClick={() => setFilter("all")}
        className={filter === "all" ? "font-bold" : ""}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        className={filter === "active" ? "font-bold" : ""}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={filter === "completed" ? "font-bold" : ""}
      >
        Completed
      </button>
    </div>
  );
}

export default TodoFilter;
