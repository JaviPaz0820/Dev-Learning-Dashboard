// src/hooks/useProgress.js
// Este hook conecta la UI con el store.
// Los componentes nunca llaman a progressStore directamente.

import { useState, useEffect } from "react";
import { getProgress, toggleModule, calculateProgress } from "../store/progressStore";

export function useProgress(roadmap) {
  const [completedModules, setCompletedModules] = useState({});

  // Al montar, lee el progreso guardado
  useEffect(() => {
    const saved = getProgress(roadmap.id);
    setCompletedModules(saved.completedModules);
  }, [roadmap.id]);

  const toggle = (moduleId) => {
    const updated = toggleModule(roadmap.id, moduleId);
    setCompletedModules(updated); // actualiza estado local → React re-renderiza
  };

  const percentage = calculateProgress(roadmap, completedModules);

  return { completedModules, toggle, percentage };
}