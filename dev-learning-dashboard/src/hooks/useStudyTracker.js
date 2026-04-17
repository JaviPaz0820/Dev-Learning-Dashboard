import { getLast12Weeks, recordStudySession } from "../store/studyStore";
import { useState } from "react";

export function useStudyTracker() {
  const [weeks, setWeeks] = useState(() => getLast12Weeks());

  const record = (modulesCompleted) => {
    recordStudySession(modulesCompleted);
    setWeeks(getLast12Weeks()); // refresca el gráfico
  };

  return { weeks, record };
}