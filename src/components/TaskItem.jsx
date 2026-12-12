import { formatMinutes } from "../utils/time.js";

function daysLeft(due) {
  const today = new Date(new Date().toISOString().slice(0, 10));
  return Math.round((new Date(due) - today) / 86400000);
}

// One task row. Props: task, onToggle(id), onDelete(id)
export default function TaskItem({ task, onToggle, onDelete }) {
  const left = daysLeft(task.due);
  let dueText = left === 0 ? "Due today" : left === 1 ? "Due tomorrow" : `Due in ${left} days`;
  if (left < 0) dueText = `Overdue by ${-left} day${left === -1 ? "" : "s"}`;

  return (
    <li className={`task ${task.done ? "done" : ""} priority-${task.priority.toLowerCase()}`}>
      <input
        type="checkbox"
        id={`task-${task.id}`}
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      <label htmlFor={`task-${task.id}`} className="task-main">
        <span className="task-title">{task.title}</span>
        <span className="task-meta">
          <span className="badge">{task.course}</span>
          {formatMinutes(task.minutes)} · {dueText} · {task.priority}
        </span>
      </label>
      <button
        className="icon-btn"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task ${task.title}`}
      >
        ✕
      </button>
    </li>
  );
}
