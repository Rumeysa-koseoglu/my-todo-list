import React from "react";
import Task from "./Task";
import "../css/TaskList.css";

function TaskList() {
  return (
    <div className="todo-list-container">
      <Task />
    </div>
  );
}

export default TaskList;
