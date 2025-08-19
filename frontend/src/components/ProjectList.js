import React from "react";

function ProjectList({ projects, page, limit, total, onEdit, onDelete, onPageChange }) {
  const totalPages = Math.ceil(total / limit);
  return (
    <div>
      <table className="min-w-full card">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b">Name</th>
            <th className="py-2 px-4 border-b">Description</th>
            <th className="py-2 px-4 border-b">Team Members</th>
            <th className="py-2 px-4 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(proj => (
            <tr key={proj._id}>
              <td className="py-2 px-4 border-b">{proj.name}</td>
              <td className="py-2 px-4 border-b">{proj.description}</td>
              <td className="py-2 px-4 border-b">
                {proj.teamMembers.map(tm => tm.name).join(", ")}
              </td>
              <td className="py-2 px-4 border-b">
                <button onClick={() => onEdit(proj)} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 mr-2">Edit</button>
                <button onClick={() => onDelete(proj._id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-center items-center my-4">
        <button onClick={() => onPageChange(page - 1)} disabled={page === 1} className="mx-1 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50">Prev</button>
        <span className="mx-2">{page} / {totalPages}</span>
        <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages} className="mx-1 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}
export default ProjectList;