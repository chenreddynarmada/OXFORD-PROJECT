import React, { useState, useEffect } from "react";
import "./Sidebar.css";
import logo from "../assets/oxford-logo.png";

export default function Sidebar({ activePage, setActivePage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuItems = [
    { icon: "🏠", label: "Home" },
    { icon: "📬", label: "My Courses" },
    { icon: "📄", label: "Assignments" },
    { icon: "📋", label: "Time Table" },
    { icon: "💬", label: "Forum" },
    { icon: "⚙️", label: "Settings" },
  ];

  return (
    <>
      {/* Dark overlay — only on mobile when expanded */}
      {isOpen && isMobile && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.45)",
            zIndex: 998,
          }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`sidebar ${isOpen ? "expanded" : ""}`}
        style={isMobile ? {
          position: "fixed",
          top: 0, left: 0,
          height: "100vh",
          zIndex: 999,
        } : {}}
      >
        {/* Header */}
        <div className="sidebar-header">
          <img src={logo} alt="Oxford" className="sidebar-logo" />
          {isOpen && <span className="logo-text">OXFORD</span>}
          <span
            className="hamburger"
            onClick={() => setIsOpen(!isOpen)}
            title="Toggle Menu"
          >
            ☰
          </span>
        </div>

        {/* Profile */}
        <div
          className="profile-section"
          onClick={() => {
            setActive("Profile");
            setActivePage("Profile");
            if (isMobile) setIsOpen(false);
          }}
          style={{ cursor: "pointer" }}
        >
          <div className="profile-avatar">
            <img src="https://i.pravatar.cc/60?img=12" alt="Alex" />
          </div>
          {isOpen && (
            <div className="profile-info">
              <p className="profile-name">Hi, Alex</p>
              <p className="profile-id">E173037</p>
            </div>
          )}
        </div>

        {/* Menu Items */}
        <nav className="menu-list">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`menu-btn ${active === item.label ? "active" : ""}`}
              onClick={() => {
                setActive(item.label);
                setActivePage(item.label);
                if (isMobile) setIsOpen(false);
              }}
              title={item.label}
            >
              <span className="menu-icon">{item.icon}</span>
              {isOpen && <span className="menu-label">{item.label}</span>}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}