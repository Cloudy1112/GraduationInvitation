const cleanParam = (value, maxLength) => {
  if (!value) return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
};

export function getGuestFromUrl() {
  if (typeof window === 'undefined') {
    return { name: '', pronoun: 'bạn', greeting: 'Thân mời bạn', group: '' };
  }

  const params = new URLSearchParams(window.location.search);
  const name = cleanParam(params.get('ten') || params.get('name'), 50);
  const pronoun = cleanParam(params.get('xung') || params.get('salutation'), 15) || 'bạn';
  const group = cleanParam(params.get('nhom') || params.get('ban'), 30);

  return {
    name,
    pronoun,
    group,
    greeting: name ? `Thân mời ${pronoun} ${name}` : 'Thân mời bạn',
  };
}

export function buildGoogleCalendarUrl(config) {
  const start = new Date(config.isoDate);
  const end = new Date(config.endIsoDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return '';
  }

  const formatUtc = (date) =>
    date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Lễ Tốt Nghiệp — ${config.graduateName}`,
    dates: `${formatUtc(start)}/${formatUtc(end)}`,
    details: `${config.major} · ${config.university}\n${config.personalNote}`,
    location: `${config.venue}, ${config.address}`,
  });

  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}
