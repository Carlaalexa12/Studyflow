import React, { useState, useEffect } from 'react';

function TaskList() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [taskInput, setTaskInput] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (taskInput.trim()) {
      setTasks([...tasks, { text: taskInput, completed: false }]);
      setTaskInput('');
    }
  };

  const toggleDone = (index) => {
    const updated = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updated);
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask();
  };

  return (
    <div className="card mb-3" style={{ backgroundColor: 'var(--card-bg)' }}>
      <div className="card-body">
        <h4 className="card-title">📌 Task List</h4>
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="form-control mb-2"
          placeholder="Type a task and press Enter"
        />

        <ul className="list-group">
          {tasks.map((task, index) => (
            <li
              key={index}
              className={`list-group-item d-flex justify-content-between align-items-center ${
                task.completed ? 'text-decoration-line-through' : ''
              }`}
            >
              {task.text}
              <div>
                <button
                  className="btn btn-sm btn-success me-2"
                  onClick={() => toggleDone(index)}
                >
                  ✔
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeTask(index)}
                >
                  ✖
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TaskList;

