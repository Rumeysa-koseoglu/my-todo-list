import React from 'react'
import "../css/TaskForm.css"

function TaskForm() {
  return (
    <div>
      <div className="container">
        <input type="text" placeholder="enter a task.."/>
        <button className="add-btn">ADD</button>
      </div>
    </div>
  )
}

export default TaskForm

