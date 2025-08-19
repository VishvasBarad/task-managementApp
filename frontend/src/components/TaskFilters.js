import React, { useState } from "react";

function TaskFilters({ onChange, projects, teams }) {
  const [filters, setFilters] = useState({
    project: "", member: "", status: "", search: "", startDate: "", endDate: ""
  });
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    onChange({ ...filters, [e.target.name]: e.target.value });
  };
  return (
    <div className="card mb-4">
      <h3 className="text-md font-semibold mb-2">Filters</h3>
      <div className="flex flex-wrap gap-4">
        <select name="project" value={filters.project} onChange={handleChange} className="input w-40">
          <option value="">All Projects</option>
          {projects.map(p => (<option key={p._id} value={p._id}>{p.name}</option>))}
        </select>
        <select name="member" value={filters.member} onChange={handleChange} className="input w-40">
          <option value="">All Members</option>
          {teams.map(tm => (<option key={tm._id} value={tm._id}>{tm.name}</option>))}
        </select>
        <select name="status" value={filters.status} onChange={handleChange} className="input w-40">
          <option value="">All Status</option>
          <option value="to-do">To-Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <input name="search" value={filters.search} onChange={handleChange} className="input w-40" placeholder="Search..." />
        <input name="startDate" type="date" value={filters.startDate} onChange={handleChange} className="input w-36" />
        <input name="endDate" type="date" value={filters.endDate} onChange={handleChange} className="input w-36" />
      </div>
    </div>
  );
}
export default TaskFilters;