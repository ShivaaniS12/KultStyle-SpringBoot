import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { api } from "./api";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import OrderDetails from "./pages/OrderDetails";

function App() {
  const [user, setUser] = useState(undefined);
  const { pathname, search } = useLocation();

  useEffect(() => {
    api("/me")
      .then(setUser)
      .catch(() => setUser(null));
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  if (user === undefined) return null;
  const secure = (page) => (user ? page : <Navigate to="/login" replace />);

  return (
    <>
      <Navbar key={"nav" + pathname + search} user={user} />
      <Routes key={"page" + pathname + search}>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout onLogout={setUser} />} />
        <Route path="/profile" element={secure(<Profile user={user} />)} />
        <Route path="/cart" element={secure(<Cart />)} />
        <Route path="/wishlist" element={secure(<Wishlist />)} />
        <Route path="/checkout" element={secure(<Checkout user={user} />)} />
        <Route path="/order-success" element={secure(<OrderSuccess />)} />
        <Route path="/my-orders" element={secure(<MyOrders />)} />
        <Route path="/order-details" element={secure(<OrderDetails />)} />
      </Routes>
      <Footer />
    </>
  );
}

function Logout({ onLogout }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    api("/logout", "POST").finally(() => {
      onLogout(null);
      setDone(true);
    });
  }, [onLogout]);
  return done ? <Navigate to="/login" replace /> : null;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
