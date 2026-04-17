// src/store/progressStore.js
// Toda lectura y escritura de progreso pasa por aquí.
// Si en el futuro migras a un backend, solo cambias ESTE archivo.

const PREFIX = "dld:progress:";

// Lee el progreso de UN roadmap desde localStorage.
// Si no existe, devuelve un objeto vacío (nunca devuelve null).
export function getProgress(roadmapId) {
  const raw = localStorage.getItem(PREFIX + roadmapId);
  if (!raw) return { roadmapId, completedModules: {}, lastUpdated: null };
  return JSON.parse(raw);
}

// Guarda el progreso completo de un roadmap.
// Siempre reemplaza todo el objeto (no hace merge parcial).
export function saveProgress(roadmapId, completedModules) {
  const data = {
    roadmapId,
    completedModules,
    lastUpdated: new Date().toISOString(),
  };
  localStorage.setItem(PREFIX + roadmapId, JSON.stringify(data));
}

// Marca o desmarca un módulo individual.
// Lee el estado actual, lo modifica, y guarda.
export function toggleModule(roadmapId, moduleId) {
  const current = getProgress(roadmapId);
  const updated = { ...current.completedModules };

  if (updated[moduleId]) {
    delete updated[moduleId];   // si ya estaba marcado, lo desmarca
  } else {
    updated[moduleId] = true;   // si no estaba, lo marca
  }

  saveProgress(roadmapId, updated);
  return updated; // devuelve el nuevo estado para que el hook lo use
}

// Calcula el porcentaje de progreso de un roadmap.
// Necesita el roadmap completo para saber cuántos módulos hay en total.
export function calculateProgress(roadmap, completedModules) {
  const total = roadmap.sections.reduce(
    (acc, section) => acc + section.modules.length,
    0
  );
  if (total === 0) return 0;
  const done = Object.keys(completedModules).length;
  return Math.round((done / total) * 100);
}