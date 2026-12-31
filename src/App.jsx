import { useEffect, useMemo, useRef, useState } from 'react';
import Countdown from './components/Countdown';
import { EVENT_CONFIG } from './config/invitation';
import { buildGoogleCalendarUrl, getGuestFromUrl } from './utils/guest';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Dự phòng nếu trình duyệt trong Zalo / Messenger chặn Clipboard API
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export default function App() {
  const guest = useMemo(() => getGuestFromUrl(), []);
  const calendarUrl = useMemo(() => buildGoogleCalendarUrl(EVENT_CONFIG), []);
  const [imgFailed, setImgFailed] = useState(false);
  const [copyStatus, setCopyStatus] = useState('idle');
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyPhone = async () => {
    const rawPhone = EVENT_CONFIG.contactPhone.replace(/\s+/g, '');
    if (!rawPhone) return;

    const ok = await copyText(rawPhone);
    setCopyStatus(ok ? 'copied' : 'error');

    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
    }, 2000);
  };

  return (
    <div className="page-shell">
      <main className="card">
        {/* Phần bìa & lời mời cá nhân hóa */}
        <header className="hero">
          <p className="eyebrow">Thiệp mời tốt nghiệp · {EVENT_CONFIG.hashtag}</p>

          <div className="portrait-frame">
            {EVENT_CONFIG.coverImage && !imgFailed ? (
              <img
                src={EVENT_CONFIG.coverImage}
                alt={`Ảnh tốt nghiệp của ${EVENT_CONFIG.graduateName}`}
                className="portrait-img"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="portrait-fallback" aria-hidden="true">
                <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
                  <path
                    d="M32 10L6 22l26 12 26-12L32 10z"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 27v14c0 5 7.2 9 16 9s16-4 16-9V27"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M54 24v16"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
                <span>{EVENT_CONFIG.shortName}</span>
              </div>
            )}
          </div>

          <p className="greeting">{guest.greeting}</p>
          <p className="sub-greeting">đến chung vui trong Lễ Tốt Nghiệp của</p>

          <h1 className="graduate-name">{EVENT_CONFIG.graduateName}</h1>
          <p className="meta">
            {EVENT_CONFIG.major} · {EVENT_CONFIG.className}
          </p>
          <p className="university">{EVENT_CONFIG.university}</p>

          <div className="divider" aria-hidden="true" />
          <p className="personal-note">{EVENT_CONFIG.personalNote}</p>
        </header>

        {/* Đếm ngược */}
        <section className="section">
          <h2 className="section-title">Đếm ngược đến ngày vui</h2>
          <Countdown targetIso={EVENT_CONFIG.isoDate} />
        </section>

        {/* Thông tin địa điểm & thao tác nhanh */}
        <section className="section">
          <h2 className="section-title">Thời gian & Địa điểm</h2>
          <div className="info-box">
            <div className="info-row">
              <span className="info-label">Ngày tổ chức</span>
              <span className="info-value">{EVENT_CONFIG.dateLabel}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Khung giờ</span>
              <span className="info-value">{EVENT_CONFIG.timeLabel}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Địa điểm</span>
              <span className="info-value">{EVENT_CONFIG.venue}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Địa chỉ</span>
              <span className="info-value">{EVENT_CONFIG.address}</span>
            </div>
            {EVENT_CONFIG.contactPhone && (
              <div className="info-row">
                <span className="info-label">Số điện thoại</span>
                <span className="info-value">{EVENT_CONFIG.contactPhone}</span>
              </div>
            )}
          </div>

          <div className="action-row">
            <a
              href={EVENT_CONFIG.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Chỉ đường (Maps)
            </a>
            {calendarUrl && (
              <a
                href={calendarUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Lưu vào Google Lịch
              </a>
            )}
            {EVENT_CONFIG.contactPhone && (
              <button
                type="button"
                onClick={handleCopyPhone}
                className={`btn btn-outline ${copyStatus === 'copied' ? 'btn-copied' : ''}`}
              >
                {copyStatus === 'copied'
                  ? 'Đã sao chép ✓'
                  : copyStatus === 'error'
                    ? 'Không sao chép được'
                    : 'Sao chép SĐT'}
              </button>
            )}
          </div>
        </section>

        <footer className="footer">
          <p>Hẹn gặp bạn tại {EVENT_CONFIG.venue}</p>
          <p className="footer-sign">
            {EVENT_CONFIG.graduateName} · {EVENT_CONFIG.hashtag}
          </p>
        </footer>
      </main>
    </div>
  );
}
