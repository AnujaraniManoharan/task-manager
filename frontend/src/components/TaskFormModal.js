import { useState, useEffect } from "react";
import Modal from "react-modal";
import api from "../api";

Modal.setAppElement("#root"); // prevent screen reader issues

export default function TaskFormModal({ isOpen, onRequestClose, onSaved, editTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editTask, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return;

    if (editTask) {
      await api.patch(`tasks/${editTask.id}/`, { title, description });
    } else {
      await api.post("tasks/", { title, description, completed: false });
    }

    onSaved();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="bg-white p-6 max-w-md mx-auto mt-20 rounded shadow-lg outline-none"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start"
    >
      <h2 className="text-xl font-bold mb-4">{editTask ? "Edit Task" : "Add Task"}</h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded"
        />
        <div className="flex justify-end space-x-2 mt-2">
          <button
            type="button"
            className="px-4 py-2 bg-gray-400 text-white rounded"
            onClick={onRequestClose}
          >
            Cancel
          </button>
          <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
            {editTask ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
