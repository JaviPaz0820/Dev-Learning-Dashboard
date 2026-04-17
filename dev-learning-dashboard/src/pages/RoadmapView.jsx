import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { roadmaps } from "../data/roadmaps";
import { useProgress } from "../hooks/useProgress";
import { recordStudySession } from "../store/studyStore";
import "./RoadmapView.css";

export default function RoadmapView() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const roadmap    = roadmaps.find((r) => r.id === id);

  const [openSections, setOpenSections] = useState(
    () => new Set(roadmap?.sections.map((s) => s.id) ?? [])
  );

  const { completedModules, toggle, percentage } = useProgress(
    roadmap ?? { id: "", sections: [] }
  );

  if (!roadmap) {
    return (
      <div className="rv-not-found">
        <p>Roadmap no encontrado.</p>
        <button onClick={() => navigate("/")}>← Volver</button>
      </div>
    );
  }

  const toggleSection = (sectionId) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(sectionId) ? next.delete(sectionId) : next.add(sectionId);
      return next;
    });
  };

  const totalModules = roadmap.sections.reduce(
    (acc, s) => acc + s.modules.length, 0
  );
  const doneModules = Object.keys(completedModules).length;

  return (
    <div className="rv">
      <div className="rv-header">
        <button className="rv-back" onClick={() => navigate("/")}>
          ← Dashboard
        </button>

        <div className="rv-title-row">
          <span className="rv-icon">{roadmap.icon}</span>
          <div>
            <h1>{roadmap.title}</h1>
            <p>{roadmap.description}</p>
          </div>
        </div>

        <div className="rv-progress">
          <div className="rv-progress-meta">
            <span>{doneModules} de {totalModules} módulos completados</span>
            <span className="rv-pct">{percentage}%</span>
          </div>
          <div className="rv-bar-track">
            <div className="rv-bar-fill" style={{ width: `${percentage}%` }} />
          </div>
        </div>
      </div>

      <div className="rv-sections">
        {roadmap.sections.map((section) => {
          const isOpen      = openSections.has(section.id);
          const sectionDone = section.modules.filter(
            (m) => completedModules[m.id]
          ).length;

          return (
            <div key={section.id} className="rv-section">
              <button
                className="rv-section-header"
                onClick={() => toggleSection(section.id)}
              >
                <span className="rv-chevron">{isOpen ? "▾" : "▸"}</span>
                <span className="rv-section-title">{section.title}</span>
                <span className="rv-section-count">
                  {sectionDone}/{section.modules.length}
                </span>
              </button>

              {isOpen && (
                <ul className="rv-module-list">
                  {section.modules.map((mod) => {
                    const done = !!completedModules[mod.id];
                    return (
                      <li
                        key={mod.id}
                        className={`rv-module ${done ? "done" : ""}`}
                        onClick={() => {
                          const wasDone = !!completedModules[mod.id];
                          toggle(mod.id);
                          if (!wasDone) recordStudySession(1);
                        }}
                      >
                        <span className="rv-checkbox">{done ? "✓" : ""}</span>
                        <span className="rv-module-title">{mod.title}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}