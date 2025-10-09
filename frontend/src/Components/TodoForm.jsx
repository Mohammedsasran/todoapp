import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TodoForm() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editId, setEditId] = useState(null); //  Track editing task
  const [editText, setEditText] = useState("");
  const token = localStorage.getItem("token");

  //  Load tasks from MongoDB
  useEffect(() => {
    async function fetchTodos() {
      try {
        const res = await fetch("http://localhost:5000/todos", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch todos");
        const data = await res.json();
        setTasks(data);
      } catch (error) {
        console.error("Error loading todos:", error);
      }
    }
    fetchTodos();
  }, [token]);

  //  Add Task
  const handleAdd = async () => {
    if (!taskInput.trim()) return;
    const res = await fetch("http://localhost:5000/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text: taskInput }),
    });
    const newTask = await res.json();
    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  //  Delete Task
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/todos/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(tasks.filter((t) => t._id !== id));
  };

  //  Toggle Complete
  const handleToggle = async (id) => {
    const task = tasks.find((t) => t._id === id);
    const updated = await fetch(`http://localhost:5000/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ completed: !task.completed }),
    });
    const data = await updated.json();
    setTasks(tasks.map((t) => (t._id === id ? data : t)));
  };

  //  Start Editing
  const handleEdit = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
  };

  //  Save Edited Task
  const handleSave = async (id) => {
    const res = await fetch(`http://localhost:5000/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text: editText }),
    });
    const updated = await res.json();
    setTasks(tasks.map((t) => (t._id === id ? updated : t)));
    setEditId(null);
    setEditText("");
  };

  //  Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-400 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-blue-600">
          My To-Do App
        </h1>

        <button
          onClick={handleLogout}
          className="bg-gray-700 text-white px-4 py-1 rounded hover:bg-gray-800 mb-4"
        >
          Logout
        </button>

        {/* Add Task Input */}
        <div className="flex mb-4 gap-2">
          <input
            type="text"
            placeholder="Enter task"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            className="flex-1 border border-gray-400 p-2 rounded"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task._id}
              className="flex items-center justify-between bg-gray-100 p-3 rounded"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task._id)}
                />
                {editId === task._id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="border p-1 rounded"
                  />
                ) : (
                  <span
                    className={`${
                      task.completed ? " text-green-600" : ""
                    }`}
                     
                  >
                  
                    {task.text}

                     {task.completed && (
              <span className="ml-2 text-sm text-green-700 font-semibold">
                 Completed
                        </span>
                         )}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                {editId === task._id ? (
                  <button
                    onClick={() => handleSave(task._id)}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(task._id, task.text)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => handleDelete(task._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoForm;
