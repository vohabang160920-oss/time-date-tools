// Shared helpers for Time & Date Tools
function $(id) { return document.getElementById(id); }

function setText(id, value) {
  const el = $(id);
  if (el) el.textContent = value;
}

function showError(id, msg) {
  setText(id, msg || '');
}

function copyValue(value, btn) {
  const text = String(value ?? '');
  if (!text) return;
  const done = () => {
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = old; }, 1200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); } catch (e) {}
  document.body.removeChild(ta);
}

function pad(n) { return String(n).padStart(2, '0'); }

function formatLocalDateTime(date) {
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
    ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes()) + ':' + pad(date.getSeconds());
}

function formatDateISO(date) {
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

function parseDateInput(value) {
  // value: YYYY-MM-DD (treated as local date)
  if (!value) return null;
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return null;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  if (d.getFullYear() !== parts[0] || d.getMonth() !== parts[1] - 1 || d.getDate() !== parts[2]) return null;
  return d;
}

function formatInTimeZone(date, timeZone, options) {
  return new Intl.DateTimeFormat('en-US', Object.assign({ timeZone: timeZone }, options || {})).format(date);
}

function getZonedParts(date, timeZone) {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: timeZone,
    hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
  const parts = dtf.formatToParts(date);
  const map = {};
  for (const p of parts) map[p.type] = p.value;
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour === '24' ? '0' : map.hour),
    minute: Number(map.minute),
    second: Number(map.second)
  };
}

function getTimeZoneOffsetMinutes(date, timeZone) {
  // offset = tzTime - utcTime (in minutes)
  const p = getZonedParts(date, timeZone);
  const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return (asUTC - date.getTime()) / 60000;
}

function zonedTimeToUtc(parts, timeZone) {
  // parts: {year,month,day,hour,minute,second}
  const utcGuess = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second || 0);
  const date = new Date(utcGuess);
  const offset = getTimeZoneOffsetMinutes(date, timeZone);
  // second pass for DST boundaries
  const date2 = new Date(utcGuess - offset * 60000);
  const offset2 = getTimeZoneOffsetMinutes(date2, timeZone);
  if (offset2 !== offset) return new Date(utcGuess - offset2 * 60000);
  return date2;
}

function formatOffset(minutes) {
  const sign = minutes >= 0 ? '+' : '-';
  const abs = Math.abs(Math.round(minutes));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return 'UTC' + sign + pad(h) + ':' + pad(m);
}

function getSupportedTimeZones() {
  if (typeof Intl.supportedValuesOf === 'function') {
    try { return Intl.supportedValuesOf('timeZone'); } catch (e) {}
  }
  // Fallback list (common zones)
  return [
    'UTC','Europe/London','Europe/Paris','Europe/Berlin','Europe/Moscow',
    'Africa/Cairo','Africa/Johannesburg','Asia/Dubai','Asia/Karachi','Asia/Kolkata',
    'Asia/Dhaka','Asia/Bangkok','Asia/Ho_Chi_Minh','Asia/Jakarta','Asia/Shanghai',
    'Asia/Hong_Kong','Asia/Tokyo','Asia/Seoul','Australia/Sydney','Pacific/Auckland',
    'America/St_Johns','America/Halifax','America/New_York','America/Chicago',
    'America/Denver','America/Los_Angeles','America/Anchorage','Pacific/Honolulu',
    'America/Sao_Paulo','America/Mexico_City'
  ];
}

function populateTimeZoneSelect(select, preferred) {
  if (!select) return;
  const zones = getSupportedTimeZones();
  const local = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const list = zones.slice();
  if (local && !list.includes(local)) list.unshift(local);
  if (preferred && !list.includes(preferred)) list.unshift(preferred);
  select.innerHTML = '';
  for (const z of list) {
    const opt = document.createElement('option');
    opt.value = z;
    opt.textContent = z;
    select.appendChild(opt);
  }
  if (preferred && list.includes(preferred)) select.value = preferred;
  else if (local && list.includes(local)) select.value = local;
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = $(btn.getAttribute('data-copy-target'));
      const value = target ? (target.value !== undefined && target.tagName !== 'DIV' && target.tagName !== 'SPAN' ? target.value : target.textContent) : '';
      copyValue(value, btn);
    });
  });
}

document.addEventListener('DOMContentLoaded', initCopyButtons);


// Theme + homepage search
document.addEventListener('DOMContentLoaded',()=>{
 const saved=localStorage.getItem('tdtools-theme');
 if(saved)document.documentElement.dataset.theme=saved;
 else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark';
 const nav=document.querySelector('.nav');
 if(nav){const b=document.createElement('button');b.className='theme-toggle';b.textContent='Dark / Light';b.onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('tdtools-theme',next)};nav.appendChild(b)}
 const search=document.getElementById('tool-search');
 if(search)search.addEventListener('input',()=>{const q=search.value.toLowerCase();document.querySelectorAll('.card').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(q)?'':'none')});
});
