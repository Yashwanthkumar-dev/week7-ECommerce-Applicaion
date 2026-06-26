import { useState } from "react";
import { Link } from "react-router-dom";

import AdminOrders from "./AdminOrder";
import AdminUsers from "./AdminUsers";
import AdminProducts from "./AdminProducts";
import AdminCategory from "./AdminCategory";

const tabs = [
  { key: "products", label: "Products" },
  { key: "categories", label: "Categories" },
  { key: "orders", label: "Orders" },
  { key: "users", label: "Users" },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("orders");

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">

      {/* HEADER */}
      <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">
          Tech<span className="text-[#2563EB]">Cart</span> Admin
        </h1>

        <Link to="/homepage" className="text-sm text-white/50 hover:text-white">
          ← Back to site
        </Link>
      </div>

      {/* TABS */}
      <div className="flex border-b border-white/10 px-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition ${
              activeTab === tab.key
                ? "border-[#2563EB] text-white"
                : "border-transparent text-white/50 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="p-6">

        {activeTab === "products" && <AdminProducts />}

        {activeTab === "categories" && <AdminCategory />}

        {activeTab === "orders" && <AdminOrders />}

        {activeTab === "users" && <AdminUsers />}

      </div>
    </div>
  );
};

export default AdminDashboard;