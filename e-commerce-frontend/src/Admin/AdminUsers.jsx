import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/userApi";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Idha user ah delete pannanuma? Permanent ah poidum."))
      return;
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Delete failed");
    }
  };

  if (loading) return <p className="text-white/50">Loading users...</p>;

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-white/50 border-b border-white/10">
          <th className="py-2 pr-4">Name</th>
          <th className="py-2 pr-4">Email</th>
          <th className="py-2 pr-4">Role</th>
          <th className="py-2 pr-4"></th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="border-b border-white/5">
            <td className="py-3 pr-4">{u.name}</td>
            <td className="py-3 pr-4 text-white/60">{u.email}</td>
            <td className="py-3 pr-4">
              <span
                className={`text-xs px-2 py-1 rounded ${
                  u.role === "ADMIN"
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-white/5 text-white/50"
                }`}
              >
                {u.role}
              </span>
            </td>
            <td className="py-3 pr-4">
              {u.id !== currentUser?.id && (
                <button
                  onClick={() => handleDelete(u.id)}
                  className="text-red-400 text-xs hover:underline"
                >
                  Delete
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default AdminUsers;