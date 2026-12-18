import { useEffect, useState } from 'react';

export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [status, setStatus] = useState('Initializing...');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const messages = ['Initializing...', 'Loading assets...', 'Building portfolio...', 'Almost ready...'];
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 20) + 10;
      if (current > 100) current = 100;
      setPct(current);
      setStatus(messages[Math.floor((current / 100) * (messages.length - 1))]);
      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => setHidden(true), 600);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  if (hidden) return null;

  return (
    <div id="preloader">
      <div className="preloader-inner">
        <div className="preloader-avatar"><i className="fas fa-robot"></i></div>
        <div className="preloader-pct">{String(pct).padStart(2, '0')}%</div>
        <div className="preloader-bar">
          <div className="preloader-progress" style={{ width: `${pct}%` }}></div>
        </div>
        <div className="preloader-status">{status}</div>
      </div>
    </div>
  );
}
