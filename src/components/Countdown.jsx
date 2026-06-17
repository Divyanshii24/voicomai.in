import { useEffect, useMemo, useState } from "react";

const target = new Date("2026-06-29T00:00:00+05:30").getTime();

function getRemaining() {
  const distance = Math.max(0, target - Date.now());
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

export default function Countdown() {
  const [remaining, setRemaining] = useState(getRemaining);
  const units = useMemo(() => Object.entries(remaining), [remaining]);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="countdown" aria-label="Countdown to June 29, 2026">
      {units.map(([unit, value]) => (
        <div key={unit}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{unit}</span>
        </div>
      ))}
    </div>
  );
}
