import React, { useState } from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

export default function App() {
  const [refresh, setRefresh] = useState(false);

  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
  <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
    <h1 className="text-3xl font-bold text-center text-primary mb-6">
      Task Manager
    </h1>
    <TaskForm onTaskAdded={() => setRefresh(!refresh)} />
    <TaskList key={refresh} />
  </div>
</div>

  );
}
