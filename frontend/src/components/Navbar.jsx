import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ user }) {
  const [popup, setPopup] = useState(null); // 'about' | 'contact' | 'login'
  const { pathname } = useLocation();
  const show = (name) => ({ display: popup === name ? "flex" : undefined });
  const open = (name) => (e) => {
    e.preventDefault();
    setPopup(name);
  };
  const close = () => setPopup(null);

  // Guests see the login popup once, after scrolling down
  useEffect(() => {
    if (user) return;
    const onScroll = () => {
      if (window.scrollY > 350) {
        setPopup("login");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [user]);

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <Link to="/home">KultStyle</Link>
        </div>
        <ul className="nav-links">
          <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <a href="#" onClick={open("about")}>
              About
            </a>
          </li>
          <li>
            <a href="#" onClick={open("contact")}>
              Contact
            </a>
          </li>
          {!user ? (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/products">Shop</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
              <li>
                <Link to="/wishlist">Wishlist</Link>
              </li>
              <li>
                <Link to="/my-orders">My Orders</Link>
              </li>
              <li>
                <Link to="/profile">Profile</Link>
              </li>
              <li>
                <Link to="/logout">Logout</Link>
              </li>
            </>
          )}
        </ul>
      </nav>

      {user && pathname === "/home" && (
        <div className="welcome-banner">Welcome, {user.fullName}</div>
      )}

      <div id="aboutPopup" className="popup-overlay" style={show("about")}>
        <div className="popup-box">
          <span className="close-btn" onClick={close}>
            &times;
          </span>
          <h2>About KultStyle</h2>
          <p>
            Established in 2014, KultStyle has spent over a decade bringing
            everyday fashion to men, women and kids, with clothing, footwear and
            accessories chosen for comfort and confidence.
          </p>
          <p>
            Explore the collection, save your favourites to your wishlist, pick
            what you love and keep track of your orders, all in one place.
          </p>
        </div>
      </div>

      <div id="contactPopup" className="popup-overlay" style={show("contact")}>
        <div className="popup-box">
          <span className="close-btn" onClick={close}>
            &times;
          </span>
          <h2>Contact Us</h2>
          <p>
            <strong>Email:</strong> support@kultstyle.com
          </p>
          <p>
            <strong>Phone:</strong> +91 9876543210
          </p>
          <p>
            <strong>Location:</strong> Bengaluru, Karnataka, India
          </p>
        </div>
      </div>

      {!user && (
        <div
          id="loginScrollPopup"
          className="popup-overlay"
          style={show("login")}
        >
          <div className="popup-box">
            <span className="close-btn" onClick={close}>
              &times;
            </span>
            <h2>Login Required</h2>
            <p>
              Please login to explore KultStyle products, add items to cart,
              wishlist and place orders.
            </p>
            <Link to="/login" className="popup-login-btn">
              Login Now
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
