import React, { useState } from 'react';

const TaskList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Task 1", status: "done" },
    { id: 2, name: "Task 2", status: "not done" },
    { id: 3, name: "Task 3", status: "done" }
  ]);

  const toggleStatus = (index) => {
    const updatedTasks = tasks.map((task, i) => {
      if (i === index) {
        // Return a new object with the toggled status
        return {
          ...task,
          status: task.status === "done" ? "not done" : "done"
        };
      }
      return task; // Return unchanged task
    });

    setTasks(updatedTasks);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Employee Task List</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
            <span style={{ fontWeight: 'bold' }}>{task.name}</span>: 
            <span style={{ 
              margin: '0 10px', 
              color: task.status === "done" ? "green" : "red" 
            }}>
              {task.status}
            </span>
            <button onClick={() => toggleStatus(index)}>
              Toggle Status
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;