import { useEffect, useState } from "react";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/productApi";

const emptyForm = {
  productName: "",
  price: "",
  description: "",
  brand: "",
  metaTitle: "",
  metaDescription: "",
  shortDescription: "",
  stock: "",
  categoryId: "",
  image: null,
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  // ================= FETCH PRODUCTS =================
  const fetchProducts = async () => {
    try {
      const res = await getAllProducts();
      setProducts(res.data || []);
    } catch (err) {
      console.log("PRODUCT FETCH ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
  }, []);

  // ================= INPUT HANDLERS =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setForm((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  // ================= OPEN ADD =================
  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  // ================= OPEN EDIT =================
  const openEditForm = (p) => {
    setForm({
      productName: p.productName || "",
      price: p.price || "",
      description: p.description || "",
      brand: p.brand || "",
      metaTitle: p.metaTitle || "",
      metaDescription: p.metaDescription || "",
      shortDescription: p.shortDescription || "",
      stock: p.stock ?? "",
      categoryId: p.category?.id || "",
      image: null, // backend requirement
    });

    setEditingId(p.id);
    setShowForm(true);
  };

  // ================= SUBMIT (CREATE / UPDATE) =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.image) {
      alert("⚠️ Image select pannunga (required)");
      return;
    }

    const fd = new FormData();
    fd.append("productName", form.productName);
    fd.append("price", form.price);
    fd.append("description", form.description);
    fd.append("brand", form.brand);
    fd.append("metaTitle", form.metaTitle);
    fd.append("metaDescription", form.metaDescription);
    fd.append("shortDescription", form.shortDescription);
    fd.append("stock", form.stock);
    fd.append("categoryId", form.categoryId);
    fd.append("image", form.image);

    try {
      setSaving(true);

      if (editingId) {
        await updateProduct(editingId, fd);
      } else {
        await createProduct(fd);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.log("SAVE ERROR:", err);
      alert(err.response?.data || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Delete failed");
    }
  };

  // ================= UI =================
  if (loading) {
    return <p className="text-white/50">Loading products...</p>;
  }

  return (
    <div>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Products ({products.length})</h2>

        <button
          onClick={openAddForm}
          className="bg-blue-600 px-4 py-2 rounded text-sm hover:bg-blue-700"
        >
          + Add Product
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-white/50 border-b border-white/10">
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Brand</th>
              <th className="py-2 pr-4">Price</th>
              <th className="py-2 pr-4">Stock</th>
              <th className="py-2 pr-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-white/5">
                <td className="py-3 pr-4">{p.productName}</td>
                <td className="py-3 pr-4 text-white/60">{p.brand}</td>
                <td className="py-3 pr-4">₹{p.price}</td>
                <td className="py-3 pr-4">
                  <span
                    className={p.stock > 0 ? "text-green-400" : "text-red-400"}
                  >
                    {p.stock}
                  </span>
                </td>

                <td className="py-3 pr-4 flex gap-3">
                  <button
                    onClick={() => openEditForm(p)}
                    className="text-blue-400 text-xs hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-400 text-xs hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FORM MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-[#0F172A] border border-white/10 rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingId ? "Edit Product" : "Add Product"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="productName"
                placeholder="Product Name"
                value={form.productName}
                onChange={handleChange}
                className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  name="price"
                  type="number"
                  placeholder="Price"
                  value={form.price}
                  onChange={handleChange}
                  className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                  required
                />

                <input
                  name="stock"
                  type="number"
                  placeholder="Stock"
                  value={form.stock}
                  onChange={handleChange}
                  className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                  required
                />
              </div>

              <input
                name="brand"
                placeholder="Brand"
                value={form.brand}
                onChange={handleChange}
                className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                required
              />

              <input
                name="categoryId"
                type="number"
                placeholder="Category ID"
                value={form.categoryId}
                onChange={handleChange}
                className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                required
              />

              <textarea
                name="shortDescription"
                placeholder="Short Description"
                value={form.shortDescription}
                onChange={handleChange}
                className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                rows={2}
                required
              />

              <textarea
                name="description"
                placeholder="Full Description"
                value={form.description}
                onChange={handleChange}
                className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                rows={3}
                required
              />

              <input
                name="metaTitle"
                placeholder="Meta Title"
                value={form.metaTitle}
                onChange={handleChange}
                className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                required
              />

              <input
                name="metaDescription"
                placeholder="Meta Description"
                value={form.metaDescription}
                onChange={handleChange}
                className="w-full p-2.5 rounded bg-white/5 border border-white/10 text-sm"
                required
              />

              {/* IMAGE */}
              <div>
                <label className="text-xs text-white/50 block mb-1">
                  Product Image
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-sm text-white/70"
                  required
                />
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-blue-600 py-2 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? "Saving..." : editingId ? "Update" : "Create"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-white/10 py-2 rounded text-sm hover:bg-white/20"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
