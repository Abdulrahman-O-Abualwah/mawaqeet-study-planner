import { useAuth } from "../context/AuthContext.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import useTasks from "../utils/useTasks.js";

export default function Planner() {
  const { user } = useAuth();
  const { tasks, addTask, toggleTask, deleteTask } = useTasks(user.id);
  const done = tasks.filter((t) => t.done).length;
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <>
      <h1>Study planner</h1>
      <div className="progress-wrap">
        <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin="0"
          aria-valuemax="100" aria-label="Tasks completed">
          <div className="progress-bar" style={{ width: `${percent}%` }} />
        </div>
        <span className="muted">{done} of {tasks.length} done ({percent}%)</span>
      </div>
      <div className="grid-2">
        <TaskForm onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      </div>
    </>
  );
}
