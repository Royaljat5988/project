import React, { useState } from "react";

function ToDoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editItem, setEditItem] = useState(null);

  const handleAdd = () => {
    if (input.trim() === "") return;

    if (editItem !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editItem].text = input;
      setTasks(updatedTasks);
      setEditItem(null);
    } else {
      setTasks([...tasks, { text: input, completed: false }]);
    }

    setInput("");
  };

  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const handleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const handleEdit = (index) => {
    setInput(tasks[index].text);
    setEditItem(index);
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          font-family: 'Orbitron', sans-serif;
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
         
        }

        .todo-container {
          max-width: 500px;
          margin: 40px auto;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 0 25px rgba(0, 255, 255, 0.2);
          backdrop-filter: blur(10px);
        }

        .heading {
          text-align: center;
          font-size: 30px;
          color: #00fff7;
          text-shadow: 0 0 15px #00fff7;
          margin-bottom: 25px;
        }

        .input-box {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .input {
          flex: 1;
          padding: 12px;
          font-size: 16px;
          border-radius: 10px;
          border: none;
          outline: none;
          background-color: #1e1e2f;
          color: white;
        }

        .add-btn {
          background: #00ffc6;
          color: #000;
          padding: 12px 18px;
          border: none;
          border-radius: 10px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 0 10px #00ffc6;
        }

        .add-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 20px #00ffc6;
        }

        .task-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .task-item {
          background: #1c1c2b;
          padding: 15px 20px;
          margin-bottom: 15px;
          border-radius: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: 0.3s;
          border-left: 4px solid #00fff7;
        }

        .task-item.completed {
          background: #112d1a;
          border-left: 4px solid #00ff6e;
          text-decoration: line-through;
          opacity: 0.8;
        }

        .task-text {
          font-size: 18px;
        }

        .btn-group {
          display: flex;
          gap: 10px;
        }

        .btn {
          padding: 6px 10px;
          font-size: 14px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .complete-btn {
          background-color: #00ff6e;
          color: #000;
          box-shadow: 0 0 10px #00ff6e;
        }

        .edit-btn {
          background-color: #ffd93d;
          color: #000;
          box-shadow: 0 0 10px #ffd93d;
        }

        .delete-btn {
          background-color: #ff4d4d;
          color: #000;
          box-shadow: 0 0 10px #ff4d4d;
        }

        .btn:hover {
          transform: scale(1.1);
        }
      `}</style>

      <div className="todo-container">
        <h2 className="heading">To-Do App</h2>

        <div className="input-box">
          <input
            type="text"
            placeholder="Add your legendary task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="input"
          />
          <button onClick={handleAdd} className="add-btn">
            {editItem !== null ? "Update" : "Add"}
          </button>
        </div>

        <ul className="task-list">
          {tasks.map((task, index) => (
            <li
              key={index}
              className={`task-item ${task.completed ? "completed" : ""}`}
            >
              <span className="task-text">{task.text}</span>
              <div className="btn-group">
                <button onClick={() => handleComplete(index)} className="btn complete-btn">
                  ✅
                </button>
                <button onClick={() => handleEdit(index)} className="btn edit-btn">
                  ✏️
                </button>
                <button onClick={() => handleDelete(index)} className="btn delete-btn">
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default ToDoApp;