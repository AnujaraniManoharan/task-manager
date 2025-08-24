import React, { useState } from "react";
import api from "../api";

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await api.post("/tasks/", { title, completed: false });
    onTaskAdded(res.data);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
  <input
    type="text"
    className="flex-1 p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
    placeholder="Add a new task..."
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />
  <button
    type="submit"
    className="bg-primary text-white px-5 py-2 rounded-xl shadow hover:bg-blue-600 transition"
  >
    Add
  </button>
</form>

  );
}
