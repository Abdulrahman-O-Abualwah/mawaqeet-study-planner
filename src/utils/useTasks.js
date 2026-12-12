import { useEffect, useState } from "react";

// Custom hook: the logged-in user's tasks, saved in localStorage per user.
export default function useTasks(userId) {
  const key = `mawaqeet-tasks-${userId}`;

  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(tasks));
  }, [key, tasks]);

  const addTask = (task) => setTasks((prev) => [...prev, task]);
  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  return { tasks, addTask, toggleTask, deleteTask };
}
