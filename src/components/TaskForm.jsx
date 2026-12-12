import { useState } from "react";

const EMPTY = { title: "", course: "", due: "", minutes: "60", priority: "Medium" };

function validate(values) {
  const errors = {};
  if (values.title.trim().length < 3) errors.title = "Title must be at least 3 characters.";
  if (!/^[A-Za-z]{2,4}\s?\d{3}$/.test(values.course.trim()))
    errors.course = "Use a course code like CPIT405.";
  if (!values.due) {
    errors.due = "Pick a due date.";
  } else {
    const today = new Date().toISOString().slice(0, 10);
    if (values.due < today) errors.due = "Due date can't be in the past.";
  }
  const mins = Number(values.minutes);
  if (!Number.isInteger(mins) || mins < 15 || mins > 480)
    errors.minutes = "Study time must be 15–480 minutes.";
  return errors;
}

// Form to add a study task. Props: onAdd(task)
export default function TaskForm({ onAdd }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    // Clear a field's error as the user fixes it
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onAdd({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title: values.title.trim(),
      course: values.course.trim().toUpperCase().replace(/\s/g, ""),
      due: values.due,
      minutes: Number(values.minutes),
      priority: values.priority,
      done: false,
    });
    setValues(EMPTY);
  }

  return (
    <form className="card task-form" onSubmit={handleSubmit} noValidate aria-labelledby="add-heading">
      <h2 id="add-heading">Add a study task</h2>

      <div className="field">
        <label htmlFor="title">Task</label>
        <input id="title" name="title" value={values.title} onChange={handleChange}
          placeholder="e.g. Revise React hooks" aria-invalid={!!errors.title}
          aria-describedby="title-error" />
        <span id="title-error" className="error">{errors.title}</span>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="course">Course code</label>
          <input id="course" name="course" value={values.course} onChange={handleChange}
            placeholder="CPIT405" aria-invalid={!!errors.course} aria-describedby="course-error" />
          <span id="course-error" className="error">{errors.course}</span>
        </div>
        <div className="field">
          <label htmlFor="due">Due date</label>
          <input id="due" name="due" type="date" value={values.due} onChange={handleChange}
            aria-invalid={!!errors.due} aria-describedby="due-error" />
          <span id="due-error" className="error">{errors.due}</span>
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="minutes">Study time (minutes)</label>
          <input id="minutes" name="minutes" type="number" min="15" max="480" step="15"
            value={values.minutes} onChange={handleChange}
            aria-invalid={!!errors.minutes} aria-describedby="minutes-error" />
          <span id="minutes-error" className="error">{errors.minutes}</span>
        </div>
        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={values.priority} onChange={handleChange}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn">Add task</button>
    </form>
  );
}
