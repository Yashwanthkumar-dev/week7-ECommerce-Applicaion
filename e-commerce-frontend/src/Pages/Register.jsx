import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/authApi";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await register(formData);
      console.log(res.data);

      alert("Account created successfully 🎉");
      navigate("/");
    } catch (err) {
      console.log(err);
      setError(err.response?.data || "Registration failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0F172A] min-h-screen flex items-center justify-center px-4">
      <div className="relative w-full max-w-md text-white p-8 backdrop-blur-2xl bg-white/3 border border-white/10 rounded-2xl">
        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
        <p className="text-white/50 mb-6">Join TechCart today 🚀</p>

        {error && (
          <div className="mb-4 text-red-400 bg-red-500/10 p-3 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded bg-white/5 border border-white/10"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded bg-white/5 border border-white/10"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password (min 6 chars)"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 rounded bg-white/5 border border-white/10"
            required
            minLength={6}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 py-3 rounded hover:bg-blue-700"
          >
            {loading ? "Creating..." : "Register 🚀"}
          </button>

          <p className="text-center text-white/60 text-sm">
            Already have account?{" "}
            <Link to="/" className="text-blue-400">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
