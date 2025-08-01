// TaskCard.jsx
import React from 'react';
import './TaskCard.css';
import Tag from './Tag';
console.log("App loaded");
console.log("TaskCard loaded");

const TaskCard = () => {
  return (
    <article className="task_card">
      <p className="task_text">This is sample text.</p>
      <div className="task_card_bottom_line">
        <Tag tagName="HTML" />
        <Tag tagName="CSS" />
        {/* <img src={deleteicon} className="delete_icon" alt="Delete Task" /> */}
      </div>
    </article>
  );
};

export default TaskCard;
