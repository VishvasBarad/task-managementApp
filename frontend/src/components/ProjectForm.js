import React, { useState, useEffect } from "react";

function ProjectForm({ onSave, initial, onCancel, teams }) {
  const [project, setProject] = useState({ name: "", description: "", teamMembers: [] });
  useEffect(() => {
    if (initial) setProject(initial);
  }, [initial]);
  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };
  const handleSelect = (e) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    setProject({ ...project, teamMembers: selected });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(project);
    setProject({ name: "", description: "", teamMembers: [] });
  };
  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="text-xl font-bold mb-4">{initial ? "Edit" : "Add"} Project</h2>
      <div className="mb-4">
        <label className="label">Name</label>
        <input name="name" value={project.name} onChange={handleChange} className="input" required />
      </div>
      <div className="mb-4">
        <label className="label">Description</label>
        <input name="description" value={project.description} onChange={handleChange} className="input" required />
      </div>
      <div className="mb-4">
        <label className="label">Team Members</label>
        <select multiple name="teamMembers" value={project.teamMembers} onChange={handleSelect} className="input h-32">
          {teams.map(team => (
            <option key={team._id} value={team._id}>{team.name} ({team.designation})</option>
          ))}
        </select>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="button-primary">{initial ? "Update" : "Add"}</button>
        <button type="button" onClick={onCancel} className="button-secondary">Cancel</button>
      </div>
    </form>
  );
}
export default ProjectForm;