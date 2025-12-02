import React, { useState } from "react";

type TaskStatus = "Not started" | "In progress" | "Completed";

interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  dueDateTime: string;
}

const statusOptions: TaskStatus[] = ["Not started", "In progress", "Completed"];

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("Not started");
  const [dueDateTime, setDueDateTime] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // This will later call the backend API.
  // For now, we just simulate saving in memory.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!title.trim()) {
      setError("Enter a title for the task");
      return;
    }
    if (!dueDateTime) {
      setError("Enter a due date and time");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim() || undefined,
      status,
      dueDateTime,
    };

    // This will be replaced by a POST to /api/tasks
    setTasks((prev) => [...prev, newTask]);

    setSuccess("Task created successfully");
    setTitle("");
    setDescription("");
    setStatus("Not started");
    setDueDateTime("");
  };

  return (
    <div className="govuk-width-container">
      <header className="govuk-header" role="banner" data-module="govuk-header">
        <div className="govuk-header__container govuk-width-container">
          <div className="govuk-header__logo">
            <span className="govuk-header__logotype">
              <span className="govuk-header__logotype-text">HMCTS</span>
            </span>
          </div>
          <div className="govuk-header__content">
            <a href="/" className="govuk-header__link govuk-header__link--service-name">
              Caseworker task manager
            </a>
          </div>
        </div>
      </header>

      <main className="govuk-main-wrapper" id="main-content" role="main">
        <div className="govuk-grid-row">
          <div className="govuk-grid-column-two-thirds">
            <h1 className="govuk-heading-xl">Create a task</h1>
            <p className="govuk-body">
              Use this form to create tasks so you can keep track of your workload.
            </p>

            {error && (
              <div className="govuk-error-summary" aria-labelledby="error-summary-title" role="alert">
                <h2 className="govuk-error-summary__title" id="error-summary-title">
                  There is a problem
                </h2>
                <div className="govuk-error-summary__body">
                  <ul className="govuk-list govuk-error-summary__list">
                    <li>{error}</li>
                  </ul>
                </div>
              </div>
            )}

            {success && (
              <div className="govuk-panel govuk-panel--confirmation">
                <h2 className="govuk-panel__title">Task created</h2>
                <div className="govuk-panel__body">
                  {success}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="govuk-form-group">
                <label className="govuk-label govuk-label--m" htmlFor="title">
                  Task title
                </label>
                <span className="govuk-hint">
                  For example, “Review evidence bundle for Smith vs Smith”.
                </span>
                <input
                  className="govuk-input"
                  id="title"
                  name="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="govuk-form-group">
                <label className="govuk-label govuk-label--m" htmlFor="description">
                  Description (optional)
                </label>
                <span className="govuk-hint">
                  Add any details that will help you complete this task.
                </span>
                <textarea
                  className="govuk-textarea"
                  id="description"
                  name="description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="govuk-form-group">
                <fieldset className="govuk-fieldset">
                  <legend className="govuk-fieldset__legend govuk-fieldset__legend--m">
                    <h2 className="govuk-fieldset__heading">Status</h2>
                  </legend>
                  <div className="govuk-radios">
                    {statusOptions.map((option) => (
                      <div className="govuk-radios__item" key={option}>
                        <input
                          className="govuk-radios__input"
                          id={`status-${option}`}
                          name="status"
                          type="radio"
                          value={option}
                          checked={status === option}
                          onChange={() => setStatus(option)}
                        />
                        <label className="govuk-label govuk-radios__label" htmlFor={`status-${option}`}>
                          {option}
                        </label>
                      </div>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="govuk-form-group">
                <label className="govuk-label govuk-label--m" htmlFor="due">
                  Due date and time
                </label>
                <span className="govuk-hint">
                  Use local court time. For example, 2025-12-08 16:30.
                </span>
                <input
                  className="govuk-input"
                  id="due"
                  name="due"
                  type="datetime-local"
                  value={dueDateTime}
                  onChange={(e) => setDueDateTime(e.target.value)}
                />
              </div>

              <button type="submit" className="govuk-button">
                Create task
              </button>
            </form>
          </div>

          <div className="govuk-grid-column-one-third">
            <aside className="govuk-!-padding-left-4">
              <h2 className="govuk-heading-m">Tasks just created</h2>
              {tasks.length === 0 ? (
                <p className="govuk-body">No tasks yet. Create your first task.</p>
              ) : (
                <ul className="govuk-list govuk-list--bullet">
                  {tasks.map((task) => (
                    <li key={task.id}>
                      <strong>{task.title}</strong>
                      <br />
                      <span className="govuk-body-s">
                        Status: {task.status}
                        <br />
                        Due:{" "}
                        {new Date(task.dueDateTime).toLocaleString(undefined, {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
