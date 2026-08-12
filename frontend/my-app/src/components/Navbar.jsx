import { NavLink, useNavigate } from "react-router-dom";

// Navbar shown on protected pages.
// Links: Home, Contact Us, How It Works + Logout.

function Navbar() {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");

  function handleLogout() {
    // Remove the saved token so the user is logged out
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <p className="navbar-brand">Auth App</p>

        <nav className="navbar-links" aria-label="Main">
          <NavLink to="/home" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Home
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Contact Us
          </NavLink>
          <NavLink to="/how-it-works" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            How It Works
          </NavLink>
        </nav>

        <div className="navbar-right">
          {userEmail && <span className="navbar-user">{userEmail}</span>}
          <button type="button" className="logout-btn" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
