import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css"


function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const initial = user?.name?.charAt(0).toUpperCase();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">🛒 AyuFresh</div>

      <div className="nav-right">

        {/* HOME moved to right side */}
        <Link to="/">Home</Link>

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">SignUp</Link>
          </>
        ) : (
          <>
            {/* PROFILE */}
            <div className="profile">
              <div className="avatar" onClick={() => setOpen(!open)}>
                {initial}
              </div>

              {open && (
                <div className="dropdown">
                  <p onClick={() => navigate("/cart")}>🛒 Cart</p>
                  <p onClick={() => navigate("/orders")}>📦 Orders</p>

                  {/* ONLY ADMIN DASHBOARD */}
                  {user?.isAdmin && (
                    <p onClick={() => navigate("/admindashboard")}>📊 Dashboard</p>
                  )}

                  <p onClick={logout}>🚪 Logout</p>
                </div>
              )}
            </div>

            {/* MAIN LOGOUT */}
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;