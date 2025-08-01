import React from "react";
import "./Taskcolumn.css";
import TaskCard from "./TaskCard.jsx";

const TaskColumn = ({ title, icon, task, status, handleDelete }) => {
  return (
    <section className="task_column">
      <h2 className="task_column_heading">
        <img className="task_column_icon" src={icon} alt="" /> {title}
      </h2>

      {(task || [])
        .filter((t) => t.status === status)
        .map((t, index) => (
          <TaskCard
            key={index}
            title={t.task}
            tags={t.tags}
            handleDelete={handleDelete}
            index={index}
          />
        ))}
    </section>
  );
};

export default TaskColumn;
