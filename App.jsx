import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import QR from "./pages/QR";
import Survey from "./pages/Survey";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<QR />} />
        <Route path="/survey" element={<Survey />} />
      </Routes>
    </Router>
  );
}
