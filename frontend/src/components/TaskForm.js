import React, { useState, useEffect } from "react";

function TaskForm({ onSave, initial, onCancel, projects, teams }) {
  const [task, setTask] = useState({
    title: "", description: "", deadline: "", project: "", assignedMembers: [], status: "to-do"
  });
  useEffect(() => {
    if (initial) setTask(initial);
  }, [initial]);
  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };
  const handleSelectMembers = (e) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    setTask({ ...task, assignedMembers: selected });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(task);
    setTask({ title: "", description: "", deadline: "", project: "", assignedMembers: [], status: "to-do" });
  };
  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="text-xl font-bold mb-4">{initial ? "Edit" : "Add"} Task</h2>
      <div className="mb-4">
        <label className="label">Title</label>
        <input name="title" value={task.title} onChange={handleChange} className="input" required />
      </div>
      <div className="mb-4">
        <label className="label">Description</label>
        <input name="description" value={task.description} onChange={handleChange} className="input" required />
      </div>
      <div className="mb-4">
        <label className="label">Deadline</label>
        <input name="deadline" type="date" value={task.deadline ? task.deadline.slice(0,10) : ""} onChange={handleChange} className="input" required />
      </div>
      <div className="mb-4">
        <label className="label">Project</label>
        <select name="project" value={task.project} onChange={handleChange} className="input" required>
          <option value="">Select project</option>
          {projects.map(p => (<option key={p._id} value={p._id}>{p.name}</option>))}
        </select>
      </div>
      <div className="mb-4">
        <label className="label">Assigned Members</label>
        <select multiple name="assignedMembers" value={task.assignedMembers} onChange={handleSelectMembers} className="input h-32">
          {teams.map(tm => (
            <option key={tm._id} value={tm._id}>{tm.name} ({tm.designation})</option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label className="label">Status</label>
        <select name="status" value={task.status} onChange={handleChange} className="input" required>
          <option value="to-do">To-Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="button-primary">{initial ? "Update" : "Add"}</button>
        <button type="button" onClick={onCancel} className="button-secondary">Cancel</button>
      </div>
    </form>
  );
}
export default TaskForm;