import { useEffect, useState } from "react";
import {
  getCategories,
  createCategory,
  deleteCategory,
} from "../api/categoryApi";

const AdminCategory = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCategories();
  }, []);

  const handleCreate = async () => {
    if (!name) return;

    try {
      await createCategory({ name });
      setName("");
      fetchCategories();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete category?")) return;

    try {
      await deleteCategory(id);
      fetchCategories();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New Category"
          className="p-2 bg-white/5 border border-white/10 rounded text-sm"
        />
        <button
          onClick={handleCreate}
          className="bg-blue-600 px-3 py-2 rounded text-sm"
        >
          Add
        </button>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-white/50 border-b border-white/10">
            <th className="py-2">ID</th>
            <th className="py-2">Name</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {categories.map((c) => (
            <tr key={c.id} className="border-b border-white/5">
              <td className="py-2">{c.id}</td>
              <td className="py-2">{c.name}</td>
              <td>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="text-red-400 text-xs"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminCategory;
