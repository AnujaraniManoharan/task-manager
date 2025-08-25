import { useState, useEffect } from "react";
import api from "../api";

export default function TaskForm({ onSaved, editTask, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
    }
  }, [editTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return;

    if (editTask) {
      await api.patch(`tasks/${editTask.id}/`, { title, description });
      onCancel(); // stop editing
    } else {
      await api.post("tasks/", { title, description, completed: false });
    }
    setTitle("");
    setDescription("");
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
        required
      />
      <input
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Description"
      />
      <button type="submit">{editTask ? "Update Task" : "Add Task"}</button>
      {editTask && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
