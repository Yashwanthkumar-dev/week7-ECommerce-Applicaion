import { useState } from "react";
import api from "../api/axios";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      // password empty ah irundha andha field anuppama vidu
      const payload = { name: formData.name, email: formData.email };
      if (formData.password.trim() !== "") {
        payload.password = formData.password;
      }

      const res = await api.put(`/users/profile/${user.id}`, payload);

      console.log(res.data);
      setMessage("Profile updated successfully 🎉");

      // localStorage la updated name/email save pannu
      const updatedUser = { ...user, name: formData.name, email: formData.email };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setFormData((prev) => ({ ...prev, password: "" })); // password field clear
    } catch (err) {
      console.log(err);
      setMessage(err.response?.data || "Update failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0F172A] min-h-screen flex items-center justify-center px-4 text-white">
      <div className="w-full max-w-md p-8 bg-white/5 rounded-xl border border-white/10">
        <h1 className="text-2xl mb-2">My Profile</h1>
        <p className="text-white/50 mb-6 text-sm">Update your account details</p>

        {message && (
          <div className="mb-4 text-sm bg-white/10 p-3 rounded">{message}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-white/50">Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded bg-white/5 border border-white/10 mt-1"
              required
            />
          </div>

          <div>
            <label className="text-xs text-white/50">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded bg-white/5 border border-white/10 mt-1"
              required
            />
          </div>

          <div>
            <label className="text-xs text-white/50">New Password (optional)</label>
            <input
              name="password"
              type="password"
              placeholder="Leave blank to keep current password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 rounded bg-white/5 border border-white/10 mt-1"
              minLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 py-3 rounded hover:bg-blue-700"
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;