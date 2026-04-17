// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import RoadmapView from "./pages/RoadmapView";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                  element={<Dashboard />} />
        <Route path="/roadmap/:id"       element={<RoadmapView />} />
      </Routes>
    </BrowserRouter>
  );
}