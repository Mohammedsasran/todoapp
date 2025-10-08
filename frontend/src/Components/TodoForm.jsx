import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TodoForm() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Load tasks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = () => {
    if (!taskInput.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: taskInput, completed: false }]);
    setTaskInput("");
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleToggle = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleEdit = (id) => {
    const task = tasks.find((t) => t.id === id);
    setEditId(id);
    setEditText(task.text);
  };

  const handleSaveEdit = () => {
    if (!editText.trim()) return;
    setTasks(
      tasks.map((t) => (t.id === editId ? { ...t, text: editText } : t))
    );
    setEditId(null);
    setEditText("");
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  const handleLogout = () => {
    localStorage.removeItem("tasks");
    setTasks([]);
    navigate("/"); // redirect to login
  };

  return (
     <div className="min-h-screen flex items-center justify-center bg-gray-400 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-blue-600"> My To-Do App </h1>

        {/* Logout */}
        <div className="flex  mb-4">
          <button
            onClick={handleLogout}
            className="bg-gray-700 text-white px-4 py-1 rounded hover:bg-gray-800"
          >
            Logout
          </button>
        </div>

        {/* Add Task */}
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

        {/* Tasks List */}
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-gray-100 p-3 rounded"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task.id)}
                />
                {editId === task.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="border border-gray-400 p-1 rounded"
                  />
                ) : (
                  <span
                    className={`${
                      task.completed ? "line-through text-green-600" : ""
                    }`}
                  >
                    {task.text}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                {editId === task.id ? (
                  <>
                    <button
                      onClick={handleSaveEdit}
                      className="bg-blue-600 text-white px-2 py-1 rounded"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="bg-gray-600 text-white px-2 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    {!task.completed && (
                      <button
                        onClick={() => handleEdit(task.id)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoForm;
