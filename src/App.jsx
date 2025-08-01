import { useState, useEffect } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskColumn from "./components/TaskColumn";
import todoicon from "./components/direct hit.jpg";
import doingicon from "./components/star2.jpg";
import doneicon from "./components/tick.jpg";

const App = () => {
  const oldTasks = localStorage.getItem("tasks");
  const [task, setTasks] = useState(() => {
    try {
      return JSON.parse(oldTasks) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(task));
  }, [task]);

  const handleDelete = (taskIndex) => {
    const newTask = task.filter((_, index) => index !== taskIndex);
    setTasks(newTask);
  };

  return (
    <div className="app">
      <TaskForm setTasks={setTasks} />
      <main className="app_main">
        <TaskColumn title="To do" icon={todoicon} task={task} status="todo" handleDelete={handleDelete} />
        <TaskColumn title="Doing" icon={doingicon} task={task} status="doing" handleDelete={handleDelete} />
        <TaskColumn title="Done" icon={doneicon} task={task} status="done" handleDelete={handleDelete} />
      </main>
    </div>
  );
};

export default App;
