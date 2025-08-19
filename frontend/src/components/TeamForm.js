import React, { useState, useEffect } from "react";

function TeamForm({ onSave, initial, onCancel }) {
  const [team, setTeam] = useState({ name: "", email: "", designation: "" });
  useEffect(() => {
    if (initial) setTeam(initial);
  }, [initial]);
  const handleChange = (e) => {
    setTeam({ ...team, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(team);
    setTeam({ name: "", email: "", designation: "" });
  };
  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="text-xl font-bold mb-4">{initial ? "Edit" : "Add"} Team Member</h2>
      <div className="mb-4">
        <label className="label">Name</label>
        <input name="name" value={team.name} onChange={handleChange} className="input" required />
      </div>
      <div className="mb-4">
        <label className="label">Email</label>
        <input name="email" type="email" value={team.email} onChange={handleChange} className="input" required />
      </div>
      <div className="mb-4">
        <label className="label">Designation</label>
        <input name="designation" value={team.designation} onChange={handleChange} className="input" required />
      </div>
      <div className="flex gap-2">
        <button type="submit" className="button-primary">{initial ? "Update" : "Add"}</button>
        <button type="button" onClick={onCancel} className="button-secondary">Cancel</button>
      </div>
    </form>
  );
}
export default TeamForm;