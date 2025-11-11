import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  // ทำให้เวลาเดิน
  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  // แปลงเป็น m:ss
  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    if (m === 0) return `${sec}s`;
    return `${m}m ${sec < 10 ? "0" : ""}${sec}s`;
  };

  const handleReset = () => {
    setSeconds(0);
    setRunning(false);
  };

  return (
    <div
      className="border border-black border-2 rounded-3 mx-auto mt-3 p-2"
      style={{ width: "fit-content" }}
    >
      <h4 className="text-primary fw-bold">TIMER</h4>

      <div
        className="border border-3 bg-white rounded-2 mx-auto d-flex align-items-center justify-content-center mb-2"
        style={{ height: "40px", fontSize: "1.5rem", fontWeight: "bold"}}
      >
        {formatTime(seconds)}
      </div>

      <div className="d-flex justify-content-between">
        <button className="btn btn-danger" onClick={handleReset}>
          <i className="bi bi-arrow-counterclockwise"></i> Reset
        </button>

        {running ? (
          <button
            className="btn btn-warning"
            onClick={() => setRunning(false)}
          >
            <i className="bi bi-pause"></i> Pause
          </button>
        ) : (
          <button
            className="btn btn-success"
            onClick={() => setRunning(true)}
          >
            <i className="bi bi-play"></i> Run
          </button>
        )}
      </div>
    </div>
  );
};

export default Timer;
