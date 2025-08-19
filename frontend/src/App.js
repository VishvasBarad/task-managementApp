import React, { useState } from "react";
import TeamManagement from "./pages/TeamManagement";
import ProjectManagement from "./pages/ProjectManagement";
import TaskManagement from "./pages/TaskManagement";

function App() {
  const [tab, setTab] = useState("teams");
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-100">
      <nav className="flex gap-4 py-4 justify-center bg-white/80 shadow rounded-b-xl">
        <button onClick={() => setTab("teams")} className={`px-4 py-2 rounded-lg transition ${tab === "teams" ? "bg-blue-500 text-white shadow-lg" : "bg-blue-100 hover:bg-blue-200"}`}>Teams</button>
        <button onClick={() => setTab("projects")} className={`px-4 py-2 rounded-lg transition ${tab === "projects" ? "bg-green-500 text-white shadow-lg" : "bg-green-100 hover:bg-green-200"}`}>Projects</button>
        <button onClick={() => setTab("tasks")} className={`px-4 py-2 rounded-lg transition ${tab === "tasks" ? "bg-purple-500 text-white shadow-lg" : "bg-purple-100 hover:bg-purple-200"}`}>Tasks</button>
      </nav>
      {tab === "teams" && <TeamManagement />}
      {tab === "projects" && <ProjectManagement />}
      {tab === "tasks" && <TaskManagement />}
    </div>
  );
}
export default App;