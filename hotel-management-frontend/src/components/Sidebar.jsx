
import {
  LayoutDashboard,
  Hotel,
  PlusCircle,
  Settings,
  HelpCircle,
  LogOut,
  Building2,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar({ open, onClose }) {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "All Hotels", path: "/hotels", icon: Hotel },
    { name: "Add Hotel", path: "/add-hotel", icon: PlusCircle },
  ];

  return (
    <>
      {open && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Building2 size={25} />
          </div>
          <div>
            <h2>StayEase</h2>
            <span>HOTEL MANAGEMENT</span>
          </div>
          <button className="sidebar-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
                onClick={onClose}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-label">SUPPORT</div>

          <button className="sidebar-link">
            <Settings size={20} />
            <span>Settings</span>
          </button>

          <button className="sidebar-link">
            <HelpCircle size={20} />
            <span>Help Center</span>
          </button>

          <div className="sidebar-profile">
            <div className="profile-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Hotel Manager</span>
            </div>
            <LogOut size={18} />
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
