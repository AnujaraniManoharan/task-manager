import api from "../api";

export default function TaskList({ tasks, onRefresh, onEdit }) {
  const toggleStatus = async (task) => {
    await api.patch(`tasks/${task.id}/`, { completed: !task.completed });
    onRefresh();
  };

  const remove = async (id) => {
    await api.delete(`tasks/${id}/`);
    onRefresh();
  };

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li key={task.id} className="flex justify-between items-center p-3 bg-white rounded shadow">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleStatus(task)}
            />
            <div className={task.completed ? "line-through text-gray-400" : ""}>
              <strong>{task.title}</strong> - {task.description}
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              className="px-2 py-1 bg-yellow-400 text-white rounded"
              onClick={() => onEdit(task)}
            >
              Edit
            </button>
            <button
              className="px-2 py-1 bg-red-500 text-white rounded"
              onClick={() => remove(task.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
