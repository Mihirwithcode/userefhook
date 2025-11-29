import { useState, useRef } from 'react';

function App() {
  const [ms, setMs] = useState(0); // time in milliseconds
  const timerRef = useRef(null);

  const start = () => {
    if (timerRef.current) return; // prevent multiple intervals
    timerRef.current = setInterval(() => {
      setMs((prev) => prev + 10);
    }, 10);
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const reset = () => {
    stop();
    setMs(0);
  };

  const format = () => {
    const minutes = String(Math.floor(ms / 60000)).padStart(2, '0');
    const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
    const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
    return `${minutes}:${seconds}:${milliseconds}`;
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Stopwatch</h1>
      <h2>{format()}</h2>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
