import "./StudyGraph.css";

function getLevel(count) {
  if (count === 0) return 0;
  if (count <= 1)  return 1;
  if (count <= 3)  return 2;
  if (count <= 6)  return 3;
  return 4;
}

// Solo mostramos Dom, Mar, Jue — los demás son string vacío para mantener espacio
const DAY_LABELS = ["Dom", "", "Mar", "", "Jue", "", ""];

const MONTH_NAMES = ["Ene","Feb","Mar","Abr","May","Jun",
                     "Jul","Ago","Sep","Oct","Nov","Dic"];

export default function StudyGraph({ weeks }) {
  const today = new Date().toISOString().split("T")[0];

  const monthLabels = weeks.map((week) => {
    const firstOfMonth = week.find(
      (d) => d.date && new Date(d.date + "T12:00:00").getDate() === 1
    );
    if (firstOfMonth) {
      return MONTH_NAMES[new Date(firstOfMonth.date + "T12:00:00").getMonth()];
    }
    return "";
  });

  const allReal      = weeks.flat().filter((d) => !d.future);
  const totalModules = allReal.reduce((acc, d) => acc + d.count, 0);
  const activeDays   = allReal.filter((d) => d.count > 0).length;

  const allDaysDesc = [...allReal].reverse();
  let streak = 0;
  for (const day of allDaysDesc) {
    if (day.count > 0) streak++;
    else break;
  }

  return (
    <div className="sg-wrapper">
      <div className="sg-meta">
        <span><strong>{totalModules}</strong> módulos en 12 semanas</span>
        <span><strong>{activeDays}</strong> días activos</span>
        <span>🔥 <strong>{streak}</strong> {streak === 1 ? "día seguido" : "días seguidos"}</span>
      </div>

      <div className="sg-graph">
        {/* Etiquetas de día — visibility hidden para las que no mostramos */}
        <div className="sg-day-labels">
          {DAY_LABELS.map((label, i) => (
            <span
              key={i}
              className="sg-day-label"
              style={{ visibility: label ? "visible" : "hidden" }}
            >
              {label || "x"}
            </span>
          ))}
        </div>

        <div className="sg-weeks">
          <div className="sg-month-row">
            {weeks.map((_, wi) => (
              <span key={wi} className="sg-month-label">{monthLabels[wi]}</span>
            ))}
          </div>

          <div className="sg-cells">
            {weeks.map((week, wi) => (
              <div key={wi} className="sg-week-col">
                {week.map((day, di) =>
                  day.future ? (
                    <div key={di} className="sg-cell future" />
                  ) : (
                    <div
                      key={day.date}
                      className={`sg-cell level-${getLevel(day.count)}${day.date === today ? " today" : ""}`}
                      title={`${day.date}: ${day.count} módulos`}
                    />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sg-legend">
        <span className="sg-legend-label">Menos</span>
        {[0,1,2,3,4].map((l) => (
          <div key={l} className={`sg-cell level-${l}`} />
        ))}
        <span className="sg-legend-label">Más</span>
      </div>
    </div>
  );
}