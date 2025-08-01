import React, { useState } from 'react';
import './TaskForm.css';

const availableTags = ['HTML', 'CSS', 'JavaScript', 'React'];
const statusOptions = ['todo', 'doing', 'done'];

const TaskForm = ({ setTasks }) => {
  const [taskInput, setTaskInput] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('todo');

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    const newTask = {
      task: taskInput.trim(),
      tags: selectedTags,
      status: selectedStatus,
    };

    setTasks((prev) => [...prev, newTask]);

    // Clear form
    setTaskInput('');
    setSelectedTags([]);
    setSelectedStatus('todo');
  };

  return (
    <form className="task_form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your task"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        className="task_input"
      />

      <div className="tag_buttons">
        {availableTags.map((tag) => (
          <button
            type="button"
            key={tag}
            className={`tag_button ${selectedTags.includes(tag) ? 'selected' : ''}`}
            onClick={() => toggleTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <select
        className="status_select"
        value={selectedStatus}
        onChange={(e) => setSelectedStatus(e.target.value)}
      >
        <option value="todo">To do</option>
        <option value="doing">Doing</option>
        <option value="done">Done</option>
      </select>

      <button type="submit" className="add_task_btn">+ Add Task</button>
    </form>
  );
};

export default TaskForm;
