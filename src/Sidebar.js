import React, { useState } from "react";
import { Link } from "react-router-dom";
import mixpanel from "./mixpanel";

const navItems = [
  { id: "suppliers", name: "For Suppliers", url: "/suppliers" },
  { id: "concepts", name: "New product concepts", url: "/concepts" },
  { id: "courses", name: "Online Courses", url: "/courses" },
  { id: "team", name: "Join Expert team", url: "/team" },
  { id: "about", name: "About SpecialChem", url: "/about" },
  { id: "career", name: "Career", url: "/career" },
  { id: "contact", name: "Contact us", url: "/contact" }
];

const Sidebar = () => {
  const [hovered, setHovered] = useState(null);

  const handleClick = (item) => {
    mixpanel.track("Page View", {
      pageId: item.id,
      pageName: item.name,
      pageUrl: item.url,
    });
  };

  return (
    <div 
      style={{ 
        width: "250px", 
        height: "100vh", 
        backgroundColor: "black", 
        color: "#fff", 
        padding: "20px", 
        position: "fixed", 
        top: 0, 
        left: 0 
      }}
    >
      {navItems.map((item) => (
        <div
          key={item.id}
          style={{
            margin: "15px 0",
            padding: "8px 12px",
            borderRadius: "6px",
            backgroundColor: hovered === item.id ? "#222" : "transparent",
            fontWeight: hovered === item.id ? "bold" : "normal",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={() => setHovered(item.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <Link
            to={item.url}
            style={{ color: "white", textDecoration: "none" }}
            onClick={() => handleClick(item)}
          >
            {item.name}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
