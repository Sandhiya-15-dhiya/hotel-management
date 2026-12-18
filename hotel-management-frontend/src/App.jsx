
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Hotels from "./pages/Hotels";
import AddHotel from "./pages/AddHotel";
import EditHotel from "./pages/EditHotel";
import HotelDetails from "./pages/HotelDetails";
import NotFound from "./pages/NotFound";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-layout">
      <Sidebar open={sidebarOpen} onClose={closeSidebar} />

      <div className="main-layout">
        <Navbar
          title="Hotel Management"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/hotels" element={<Hotels />} />

            <Route path="/add-hotel" element={<AddHotel />} />

            <Route path="/hotels/:id" element={<HotelDetails />} />

            <Route path="/edit-hotel/:id" element={<EditHotel />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>
            © {new Date().getFullYear()} Hotel Management System.
            All rights reserved.
          </p>
          <span>Designed for Better Hotel Management</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
