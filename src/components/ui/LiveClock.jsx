import React, { useEffect, useState } from 'react';

export default function LiveClock({ className = '' }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const date = now.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const time = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div className={`flex flex-col ${className}`}>
      <span className="text-lg font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>{time}</span>
      <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{date}</span>
    </div>
  );
}
