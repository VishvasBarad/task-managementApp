import React, { useEffect, useState } from "react";
import { getProjects, addProject, updateProject, deleteProject } from "../api/projectApi";
import { getTeams } from "../api/teamApi";
import ProjectForm from "../components/ProjectForm";
import ProjectList from "../components/ProjectList";

function ProjectManagement() {
  const [projects, setProjects] = useState([]);
  const [teams, setTeams] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchAll = async () => {
    const { projects, total } = await getProjects(page, limit);
    setProjects(projects);
    setTotal(total);
    const { teams } = await getTeams(1, 100);
    setTeams(teams);
  };

  useEffect(() => { fetchAll(); }, [page]);

  const handleSave = async (project) => {
    if (editing?._id) await updateProject(editing._id, project);
    else await addProject(project);
    setShowForm(false);
    setEditing(null);
    fetchAll();
  };

  const handleDelete = async (id) => {
    await deleteProject(id);
    fetchAll();
  };

  const handleEdit = (project) => {
    setEditing({
      ...project,
      teamMembers: project.teamMembers.map(t => t._id)
    });
    setShowForm(true);
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6 text-green-700">Project Management</h1>
      <button onClick={() => { setShowForm(true); setEditing(null); }} className="button-primary mb-4">
        Add Project
      </button>
      {showForm && (
        <ProjectForm onSave={handleSave} initial={editing || undefined} onCancel={() => { setShowForm(false); setEditing(null); }} teams={teams} />
      )}
      <ProjectList projects={projects} page={page} limit={limit} total={total} onEdit={handleEdit} onDelete={handleDelete} onPageChange={setPage} />
    </div>
  );
}
export default ProjectManagement;