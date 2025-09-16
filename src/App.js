import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Sidebar from "./Sidebar";

import Suppliers from "./pages/Suppliers";
import Concepts from "./pages/Concepts";
import Courses from "./pages/Courses";
import Team from "./pages/Team";
import About from "./pages/About";
import Career from "./pages/Career";
import Contact from "./pages/contact";

function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ marginLeft: "300px", padding: "20px" }}>
          <Routes>
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/concepts" element={<Concepts />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/team" element={<Team />} />
            <Route path="/about" element={<About />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
