// Builds a downloadable .ics calendar file entirely in the browser (no network calls).
const LOCAL_DT = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

const escapeIcs = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

function toIcsLocal(value) {
  const m = LOCAL_DT.exec(value || '');
  return m ? `${m[1]}${m[2]}${m[3]}T${m[4]}${m[5]}00` : null;
}

export function canBuildCalendar(ceremony) {
  return Boolean(toIcsLocal(ceremony.calendarStart) && toIcsLocal(ceremony.calendarEnd));
}

export function downloadCalendar(config) {
  const { ceremony, venue, bride, groom } = config;
  const start = toIcsLocal(ceremony.calendarStart);
  const end = toIcsLocal(ceremony.calendarEnd);
  if (!start || !end) return;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT',
    `UID:${start}-wedding@invitation`, `DTSTAMP:${stamp}`, `DTSTART:${start}`, `DTEND:${end}`,
    `SUMMARY:${escapeIcs(`Wedding of ${bride.name} & ${groom.name}`)}`,
    `LOCATION:${escapeIcs([venue.name, venue.address, venue.city].filter(Boolean).join(', '))}`,
    'END:VEVENT', 'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding-invitation.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
