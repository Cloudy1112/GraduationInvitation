import { useEffect, useState } from 'react';

function calculateTimeLeft(targetIso) {
  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) {
    return { valid: false, expired: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = target - Date.now();
  if (diff <= 0) {
    return { valid: true, expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    valid: true,
    expired: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (value) => String(value).padStart(2, '0');

export default function Countdown({ targetIso }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetIso));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  if (!timeLeft.valid) return null;

  if (timeLeft.expired) {
    return (
      <div className="countdown-done">
        Buổi lễ đã bắt đầu — Hẹn gặp bạn tại hội trường nhé!
      </div>
    );
  }

  const items = [
    { label: 'Ngày', value: pad(timeLeft.days) },
    { label: 'Giờ', value: pad(timeLeft.hours) },
    { label: 'Phút', value: pad(timeLeft.minutes) },
    { label: 'Giây', value: pad(timeLeft.seconds) },
  ];

  return (
    <div className="countdown-grid" aria-label="Đếm ngược đến lễ tốt nghiệp">
      {items.map((item) => (
        <div key={item.label} className="countdown-item">
          <span className="countdown-num">{item.value}</span>
          <span className="countdown-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
