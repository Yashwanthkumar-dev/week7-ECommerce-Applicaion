import { Route, Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import Layout from "./Components/Layout";
import Products from "./Pages/Product";
import CategoryProducts from "./Pages/CategoryProducts";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import Payment from "./Pages/Payment";
import Register from "./Pages/Register";
import Profile from "./Pages/Profile";
import Orders from "./Pages/Orders"; // 🔥 add pannu
import AdminRoute from "./Components/AdminRoute";
import AdminDashboard from "./Admin/AdminDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<Layout />}>
        <Route path="/homepage" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route
          path="/products/category/:categoryId"
          element={<CategoryProducts />}
        />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<Orders />} /> 
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;