import React, { useEffect, useState } from "react";
import { getTeams, addTeam, updateTeam, deleteTeam } from "../api/teamApi";
import TeamForm from "../components/TeamForm";
import TeamList from "../components/TeamList";

function TeamManagement() {
  const [teams, setTeams] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchTeams = async () => {
    const { teams, total } = await getTeams(page, limit);
    setTeams(teams);
    setTotal(total);
  };

  useEffect(() => { fetchTeams(); }, [page]);

  const handleSave = async (team) => {
    if (editing?._id) await updateTeam(editing._id, team);
    else await addTeam(team);
    setShowForm(false);
    setEditing(null);
    fetchTeams();
  };

  const handleDelete = async (id) => {
    await deleteTeam(id);
    fetchTeams();
  };

  const handleEdit = (team) => {
    setEditing(team);
    setShowForm(true);
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">Team Management</h1>
      <button onClick={() => { setShowForm(true); setEditing(null); }} className="button-primary mb-4">
        Add Team Member
      </button>
      {showForm && (
        <TeamForm onSave={handleSave} initial={editing || undefined} onCancel={() => { setShowForm(false); setEditing(null); }} />
      )}
      <TeamList teams={teams} page={page} limit={limit} total={total} onEdit={handleEdit} onDelete={handleDelete} onPageChange={setPage} />
    </div>
  );
}
export default TeamManagement;