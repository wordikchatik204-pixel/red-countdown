
import { useEffect, useState } from "react";
import "./App.css";

const TARGET = new Date(2026, 11, 15, 0, 0, 0, 0).getTime();

function getTimeLeft() {
  const diff = Math.max(0, TARGET - Date.now());

  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    milliseconds: diff % 1000,
  };
}

function App() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeLeft());
    }, 37);

    return () => clearInterval(timer);
  }, []);

  const pad = (value, length = 2) =>
    String(value).padStart(length, "0");

  return (
    <main className="app">
      <div className="noise" />

      <header className="header">
        <span className="logo">♥ RED COUNTDOWN</span>
        <span className="date">30.11.2026</span>
      </header>

      <section className="hero">
        <div className="heart">💔</div>

        <p className="eyebrow">я тебе преснюсь,малалетка</p>

        <h1>
          КРАСНЫЙ <span>ОТЧЁТ</span>
        </h1>

        <p className="subtitle">ДО 15 ДЕКАБРЯ</p>

        <div className="heartbeat">
          <span />
        </div>

        <div className="countdown">
          {[
            ["ДНЕЙ", time.days],
            ["ЧАСОВ", time.hours],
            ["МИНУТ", time.minutes],
            ["СЕКУНД", time.seconds],
          ].map(([label, value]) => (
            <div className="time-card" key={label}>
              <strong>{pad(value)}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="milliseconds">
          .{pad(time.milliseconds, 3)}
        </div>

        <p className="final-text">
          ЭТО НЕ КОНЕЦ ЭТО НАЧАЛО,ПОМНИ
        </p>
      </section>

      <footer>
        <span>30.11.2026 — 15.12.2026</span>
        <span>NO WAY BACK ♥</span>
      </footer>
    </main>
  );
}

export default App;
