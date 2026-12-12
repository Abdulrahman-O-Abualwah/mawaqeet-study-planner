import { useState } from "react";
import TaskItem from "./TaskItem.jsx";

// Filterable, searchable list of tasks.
// Props: tasks, onToggle(id), onDelete(id)
export default function TaskList({ tasks, onToggle, onDelete }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const shown = tasks
    .filter((t) => (filter === "all" ? true : filter === "done" ? t.done : !t.done))
    .filter((t) => !query || t.title.toLowerCase().includes(query) || t.course.toLowerCase().includes(query))
    .sort((a, b) => a.done - b.done || a.due.localeCompare(b.due));

  return (
    <section className="card" aria-labelledby="tasks-heading">
      <div className="card-header">
        <h2 id="tasks-heading">My tasks</h2>
        <div className="filters" role="group" aria-label="Filter tasks">
          {["all", "todo", "done"].map((f) => (
            <button
              key={f}
              className={filter === f ? "chip active" : "chip"}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All" : f === "todo" ? "To do" : "Done"}
            </button>
          ))}
        </div>
      </div>

      <label className="visually-hidden" htmlFor="task-search">Search tasks</label>
      <input
        id="task-search"
        type="search"
        className="search"
        placeholder="Search by task or course…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {shown.length === 0 ? (
        <p className="muted empty">
          {tasks.length === 0 ? "No tasks yet. Add your first one." : "No tasks match."}
        </p>
      ) : (
        <ul className="task-list">
          {shown.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  );
}
