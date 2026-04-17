import { useNavigate } from "react-router-dom";
import { roadmaps } from "../data/roadmaps";
import { getProgress, calculateProgress } from "../store/progressStore";
import { useStudyTracker } from "../hooks/useStudyTracker";
import StudyGraph from "../components/StudyGraph/StudyGraph";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const { weeks } = useStudyTracker();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dev Learning Dashboard</h1>
        <p>Trackea tu progreso en todos los roadmaps</p>
      </header>

      <StudyGraph weeks={weeks} />

      <div className="roadmap-grid">
        {roadmaps.map((roadmap) => {
          const saved      = getProgress(roadmap.id);
          const percentage = calculateProgress(roadmap, saved.completedModules);
          const total      = roadmap.sections.reduce((acc, s) => acc + s.modules.length, 0);
          const done       = Object.keys(saved.completedModules).length;

          return (
            <div
              key={roadmap.id}
              className="roadmap-card"
              onClick={() => navigate(`/roadmap/${roadmap.id}`)}
            >
              <div className="card-icon">{roadmap.icon}</div>
              <div className="card-body">
                <h2>{roadmap.title}</h2>
                <p>{roadmap.description}</p>
              </div>
              <div className="card-footer">
                <div className="progress-bar-track">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="progress-label">
                  {done}/{total} módulos · {percentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}