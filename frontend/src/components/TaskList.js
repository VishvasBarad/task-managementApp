import React from "react";

function TaskList({ tasks, page, limit, total, onEdit, onDelete, onPageChange }) {
  const totalPages = Math.ceil(total / limit);
  return (
    <div>
      <table className="min-w-full card">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b">Title</th>
            <th className="py-2 px-4 border-b">Project</th>
            <th className="py-2 px-4 border-b">Assigned</th>
            <th className="py-2 px-4 border-b">Deadline</th>
            <th className="py-2 px-4 border-b">Status</th>
            <th className="py-2 px-4 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task._id}>
              <td className="py-2 px-4 border-b">{task.title}</td>
              <td className="py-2 px-4 border-b">{task.project?.name || ""}</td>
              <td className="py-2 px-4 border-b">{task.assignedMembers.map(tm => tm.name).join(", ")}</td>
              <td className="py-2 px-4 border-b">{task.deadline ? task.deadline.slice(0,10) : ""}</td>
              <td className="py-2 px-4 border-b">{task.status}</td>
              <td className="py-2 px-4 border-b">
                <button onClick={() => onEdit(task)} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 mr-2">Edit</button>
                <button onClick={() => onDelete(task._id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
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
export default TaskList;