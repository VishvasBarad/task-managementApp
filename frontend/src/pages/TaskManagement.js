import React, { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../api/taskApi";
import { getProjects } from "../api/projectApi";
import { getTeams } from "../api/teamApi";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskFilters from "../components/TaskFilters";

function TaskManagement() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [teams, setTeams] = useState([]);
  const [filters, setFilters] = useState({});
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchAll = async () => {
    const { tasks, total } = await getTasks(filters, page, limit);
    setTasks(tasks);
    setTotal(total);
    if (projects.length === 0) {
      const { projects } = await getProjects(1, 100);
      setProjects(projects);
    }
    if (teams.length === 0) {
      const { teams } = await getTeams(1, 100);
      setTeams(teams);
    }
  };

  useEffect(() => { fetchAll(); }, [page, filters]);

  const handleSave = async (task) => {
    if (editing?._id) await updateTask(editing._id, task);
    else await addTask(task);
    setShowForm(false);
    setEditing(null);
    fetchAll();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchAll();
  };

  const handleEdit = (task) => {
    setEditing({
      ...task,
      project: task.project?._id,
      assignedMembers: task.assignedMembers.map(a => a._id)
    });
    setShowForm(true);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6 text-purple-700">Task Management</h1>
      <button onClick={() => { setShowForm(true); setEditing(null); }} className="button-primary mb-4">
        Add Task
      </button>
      <TaskFilters onChange={handleFilterChange} projects={projects} teams={teams} />
      {showForm && (
        <TaskForm onSave={handleSave} initial={editing || undefined} onCancel={() => { setShowForm(false); setEditing(null); }} projects={projects} teams={teams} />
      )}
      <TaskList tasks={tasks} page={page} limit={limit} total={total} onEdit={handleEdit} onDelete={handleDelete} onPageChange={setPage} />
    </div>
  );
}
export default TaskManagement;