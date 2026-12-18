
import { Bell, Search, Menu, ChevronDown } from "lucide-react";

function Navbar({ title, onMenuClick }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="menu-button" onClick={onMenuClick}>
          <Menu size={23} />
        </button>

        <div>
          <h2>{title}</h2>
          <p>Welcome back! Manage your properties here.</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={18} />
          <input placeholder="Search anything..." />
        </div>

        <button className="notification-button" aria-label="Notifications">
          <Bell size={20} />
          <span></span>
        </button>

        <div className="navbar-user">
          <div className="profile-avatar">A</div>
          <div className="user-details">
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>
          <ChevronDown size={17} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
