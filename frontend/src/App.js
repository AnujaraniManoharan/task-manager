import { useState, useEffect } from "react";
import Login from "./Login";
import TaskList from "./components/TaskList";
import TaskFormModal from "./components/TaskFormModal";
import api from "./api";

function App() {
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all"); // all / active / completed

  const fetchTasks = async () => {
    const res = await api.get("tasks/");
    setTasks(res.data);
  };

  useEffect(() => {
    if (userLoggedIn) fetchTasks();
  }, [userLoggedIn]);

  const handleEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  if (!userLoggedIn) return <Login onLogin={() => setUserLoggedIn(true)} />;

  // Apply filter to tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
  });

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">Task Manager</h1>

      <div className="flex justify-between mb-4">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={handleAdd}
        >
          Add Task
        </button>
        <div className="flex space-x-2">
          <button
            className="px-4 py-2 bg-gray-200 rounded"
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className="px-4 py-2 bg-gray-200 rounded"
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            className="px-4 py-2 bg-gray-200 rounded"
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
      </div>

      <TaskList tasks={filteredTasks} onRefresh={fetchTasks} onEdit={handleEdit} />

      <TaskFormModal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        onSaved={() => {
          fetchTasks();
          setModalOpen(false);
        }}
        editTask={editingTask}
      />
    </div>
  );
}

export default App;
