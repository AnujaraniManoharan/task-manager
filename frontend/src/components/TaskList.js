import React, { useState, useEffect } from "react";
import axios from "axios";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const apiUrl = "http://127.0.0.1:8000/api/tasks/";

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(apiUrl);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update
  const handleAddUpdate = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${apiUrl}${editingId}/`, { title, description });
      } else {
        await axios.post(apiUrl, { title, description, completed: false });
      }
      setTitle("");
      setDescription("");
      setEditingId(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${apiUrl}${id}/`);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle completion
  const handleToggle = async (task) => {
    try {
      await axios.put(`${apiUrl}${task.id}/`, {
        ...task,
        completed: !task.completed,
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit
  const handleEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditingId(task.id);
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-background rounded-lg shadow-task">
      <h1 className="text-2xl font-semibold mb-5 text-primary">Task Manager</h1>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition
              ${filter === f ? "bg-primary text-white" : "bg-gray-200 text-gray-700"}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Add/Edit Form */}
      <form className="mb-6 flex flex-col gap-3" onSubmit={handleAddUpdate}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="submit"
          className="bg-primary text-white px-4 py-3 rounded-lg hover:bg-indigo-600 transition font-medium"
        >
          {editingId ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* Task List */}
      <ul className="space-y-4">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center bg-white p-4 rounded-lg shadow-task"
          >
            <div
              className={`flex flex-col cursor-pointer`}
              onClick={() => handleToggle(task)}
            >
              <span
                className={`font-medium text-textGray ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.title}
              </span>
              <span
                className={`text-sm ${
                  task.completed ? "line-through text-gray-400" : "text-gray-600"
                }`}
              >
                {task.description}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleEdit(task)}
                className="text-blue-500 hover:text-blue-700 font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(task.id)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
