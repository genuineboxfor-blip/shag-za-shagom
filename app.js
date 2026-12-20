'use strict';

/* ================= helpers ================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const dk = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const pdk = (s) => { const p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
const todayK = () => dk(new Date());

const MONTHS_G = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const MONTHS_N = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const WD_FULL = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
const WD_SHORT = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
const jsToWdIdx = (js) => (js + 6) % 7;

function plural(n, f) {
  const m = Math.abs(n) % 100, d = m % 10;
  if (m > 10 && m < 20) return f[2];
  if (d > 1 && d < 5) return f[1];
  if (d === 1) return f[0];
  return f[2];
}
const fmtDay = (k) => { const d = pdk(k); return d.getDate() + ' ' + MONTHS_G[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : ''); };
const fmtDT = (ts) => { const d = new Date(ts); return d.getDate() + ' ' + MONTHS_G[d.getMonth()] + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

/* ================= icons ================= */
const svg = (p) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
const I = {
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  chevL: svg('<path d="M15 18l-6-6 6-6"/>'),
  chevR: svg('<path d="M9 18l6-6-6-6"/>'),
  check: svg('<path d="M20 6L9 17l-5-5"/>'),
  flame: svg('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
  trash: svg('<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m2 0v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6h12"/>'),
  pencil: svg('<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>'),
  x: svg('<path d="M18 6L6 18M6 6l12 12"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'),
  target: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>'),
  chart: svg('<path d="M6 20v-7M12 20V5M18 20v-10"/>'),
  gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
  download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
  upload: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 8l5-5 5 5M12 3v12"/>'),
  book: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  calendar: svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/>'),
  sparkle: svg('<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'),
  alert: svg('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/>'),
  face1: svg('<circle cx="12" cy="12" r="9"/><path d="M8 15.5c1.2-1.6 2.5-2.4 4-2.4s2.8.8 4 2.4M9 9.5h.01M15 9.5h.01"/>'),
  face2: svg('<circle cx="12" cy="12" r="9"/><path d="M8.5 15h7M9 9.5h.01M15 9.5h.01"/>'),
  face3: svg('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5h7M9 9.5h.01M15 9.5h.01"/>'),
  face4: svg('<circle cx="12" cy="12" r="9"/><path d="M8 14c1.2 1.6 2.5 2.4 4 2.4s2.8-.8 4-2.4M9 9.5h.01M15 9.5h.01"/>'),
  face5: svg('<circle cx="12" cy="12" r="9"/><path d="M7.8 13.5c1 2.2 2.5 3.3 4.2 3.3s3.2-1.1 4.2-3.3zM9 9.5h.01M15 9.5h.01"/>')
};

/* ================= state ================= */
const KEY = 'shag-za-shagom-v1';
const VERSION = '1.0.0';
let db;

function loadDB() {
  try {
    const r = localStorage.getItem(KEY);
    if (r) {
      const d = JSON.parse(r);
      if (d && Array.isArray(d.goals) && Array.isArray(d.habits) && Array.isArray(d.steps)) {
        if (!Array.isArray(d.assessments)) d.assessments = [];
        if (!d.moods || typeof d.moods !== 'object') d.moods = {};
        if (!Array.isArray(d.notes)) d.notes = [];
        if (!d.checks || typeof d.checks !== 'object') d.checks = {};
        if (!d.reviews || typeof d.reviews !== 'object' || Array.isArray(d.reviews)) d.reviews = {};
        return d;
      }
    }
  } catch (e) { /* ignore */ }
  return { goals: [], habits: [], steps: [], checks: {}, notes: [], assessments: [], moods: {}, reviews: {} };
}
function saveDB() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch (e) { toast('Не удалось сохранить данные'); }
}
db = loadDB();

const GOAL_COLORS = [
  { id: 'health', label: 'Здоровье и тело', v: '#7BA087' },
  { id: 'career', label: 'Карьера и финансы', v: '#D99B52' },
  { id: 'family', label: 'Отношения и семья', v: '#E08E6D' },
  { id: 'growth', label: 'Личный рост и обучение', v: '#8A9BC4' },
  { id: 'rest', label: 'Отдых и хобби', v: '#C48B9F' },
  { id: 'home', label: 'Дом и уют', v: '#A39274' }
];
const LEGACY_GOAL_COLORS = {
  caramel: '#D99B52', pink: '#C48B9F', blue: '#8A9BC4', sage: '#7BA087',
  lav: '#8A9BC4', peach: '#E08E6D', mint: '#7BA087', gray: '#A39274'
};
const colorOf = (goal) => {
  if (!goal || !goal.color) return GOAL_COLORS[0].v;
  const c = GOAL_COLORS.find((x) => x.id === goal.color);
  if (c) return c.v;
  return LEGACY_GOAL_COLORS[goal.color] || GOAL_COLORS[0].v;
};

/* ui state */
let tab = 'today';
let sub = 'tasks';
let statsView = 'diag';
let progDays = 7;
let draftScores = null;
let comparePrev = true;
const nowInit = new Date();
let reviewKind = 'month';
let reviewCursor = { year: nowInit.getFullYear(), month: nowInit.getMonth() + 1, quarter: Math.floor(nowInit.getMonth() / 3) + 1 };
const reviewDrafts = {};
let selK = todayK();
let hmY = new Date().getFullYear();
let hmM = new Date().getMonth();

/* ================= queries & calculations ================= */
const getGoal = (id) => db.goals.find((g) => g.id === id);
const goalHabits = (g) => db.habits.filter((h) => h.goalId === g.id);
const goalSteps = (g) => db.steps.filter((s) => s.goalId === g.id);
const isMonthly = (h) => Array.isArray(h.monthDays) && h.monthDays.length > 0;
const isDaily = (h) => !isMonthly(h) && (!h.schedule || h.schedule.length >= 7);
const daysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
const isSched = (h, d) => {
  if (isMonthly(h)) {
    const dim = daysInMonth(d.getFullYear(), d.getMonth());
    return h.monthDays.some((day) => day === d.getDate() || (day > dim && d.getDate() === dim));
  }
  return isDaily(h) || h.schedule.includes(d.getDay());
};
const isChecked = (h, k) => !!(db.checks[k] && db.checks[k][h.id]);

function habitStreak(h) {
  const startK = dk(new Date(h.createdAt));
  const t = new Date();
  if (isSched(h, t) && !isChecked(h, dk(t))) t.setDate(t.getDate() - 1);
  let s = 0;
  for (let i = 0; i < 500; i++) {
    if (dk(t) < startK) break;
    if (isSched(h, t)) {
      if (isChecked(h, dk(t))) s++;
      else break;
    }
    t.setDate(t.getDate() - 1);
  }
  return s;
}

function habitPct(h, days) {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - (days - 1));
  const cd = new Date(h.createdAt);
  if (cd > start) start.setTime(cd.getTime());
  let total = 0, done = 0;
  const d = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  while (d <= end) {
    if (isSched(h, d)) {
      total++;
      if (isChecked(h, dk(d))) done++;
    }
    d.setDate(d.getDate() + 1);
  }
  return total ? Math.round(done / total * 100) : null;
}

function goalProgress(g) {
  const hs = goalHabits(g);
  const st = goalSteps(g);
  const pcts = hs.map((h) => habitPct(h, 30)).filter((p) => p !== null);
  const hp = pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : null;
  const sp = st.length ? Math.round(st.filter((s) => s.done).length / st.length * 100) : null;
  if (hp !== null && sp !== null) return Math.round(hp * 0.6 + sp * 0.4);
  if (hp !== null) return hp;
  if (sp !== null) return sp;
  return 0;
}

function schedLabel(h) {
  if (isMonthly(h)) {
    const ds = h.monthDays.slice().sort((a, b) => a - b);
    return 'Ежемесячно · ' + ds.map((n) => n + '-е').join(', ');
  }
  if (isDaily(h)) return 'Каждый день';
  const names = h.schedule.slice().sort((a, b) => jsToWdIdx(a) - jsToWdIdx(b)).map((js) => WD_SHORT[jsToWdIdx(js)]);
  return names.join(', ');
}

function overdueSteps() {
  const t = todayK();
  return db.steps.filter((s) => !s.done && s.due && s.due < t);
}

function stepsForDay(k) {
  const t = todayK();
  if (k === t) {
    return {
      overdue: overdueSteps(),
      pending: db.steps.filter((s) => !s.done && (s.due === k || !s.due)),
      done: db.steps.filter((s) => s.done && s.doneAt && dk(new Date(s.doneAt)) === k)
    };
  }
  return {
    overdue: [],
    pending: db.steps.filter((s) => !s.done && s.due === k),
    done: db.steps.filter((s) => s.done && ((s.doneAt && dk(new Date(s.doneAt)) === k) || s.due === k))
  };
}

/* ================= sheet system ================= */
let sheetCloseTimer = null;

function openSheet(html) {
  if (sheetCloseTimer) { clearTimeout(sheetCloseTimer); sheetCloseTimer = null; }
  const w = $('#sheet-wrap'), b = $('#backdrop');
  w.innerHTML = '<div class="sheet">' + html + '</div>';
  $$('#sheet-wrap [data-close]').forEach((btn) => btn.addEventListener('click', closeSheet));
  w.classList.remove('hidden');
  b.classList.remove('hidden');
  requestAnimationFrame(() => {
    b.classList.add('show');
    const s = w.querySelector('.sheet');
    if (s) s.classList.add('open');
  });
}
function closeSheet() {
  const w = $('#sheet-wrap'), b = $('#backdrop');
  const s = w.querySelector('.sheet');
  if (!s) return;
  s.classList.remove('open');
  b.classList.remove('show');
  if (sheetCloseTimer) clearTimeout(sheetCloseTimer);
  sheetCloseTimer = setTimeout(() => {
    sheetCloseTimer = null;
    if (!w.querySelector('.sheet.open')) {
      w.classList.add('hidden');
      w.innerHTML = '';
      b.classList.add('hidden');
    }
  }, 280);
}

let toastTimer;
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function sheetHead(title) {
  return '<div class="sheet-head"><div class="sheet-title">' + esc(title) + '</div>' +
    '<button class="sheet-close" data-close>' + I.x + '</button></div>';
}

function openConfirm(title, text, yesLabel, onYes) {
  openSheet(
    sheetHead(title) +
    '<div class="info-card" style="margin-bottom:16px">' + esc(text) + '</div>' +
    '<button class="btn btn-danger" id="cf-yes">' + esc(yesLabel) + '</button>' +
    '<button class="btn btn-ghost" data-close>Отмена</button>'
  );
  $('#cf-yes').addEventListener('click', () => { closeSheet(); onYes(); });
}

/* ================= common snippets ================= */
const ringSvg = (pct, size) => {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.min(100, Math.max(0, pct)) / 100);
  return '<div class="ring" style="width:' + size + 'px;height:' + size + 'px">' +
    '<svg viewBox="0 0 ' + size + ' ' + size + '">' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke="var(--soft)" stroke-width="7" fill="none"/>' +
    '<circle class="fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke="var(--accent)" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
    '</svg><b>' + pct + '%</b></div>';
};

const goalSelectHtml = (selId) => {
  if (!db.goals.length) return '<div class="info-card">Сначала создайте цель — привычки и задачи привязываются к целям.</div>';
  return '<select id="f-goal"><option value="">Не выбрана</option>' +
    db.goals.map((g) => '<option value="' + g.id + '"' + (g.id === selId ? ' selected' : '') + '>' + esc(g.title) + '</option>').join('') +
    '</select>';
};

const emptyBlock = (icon, title, text, btnLabel, btnAction) =>
  '<div class="empty">' + icon + '<b>' + esc(title) + '</b><p>' + esc(text) + '</p>' +
  (btnLabel ? '<button class="btn-mini" data-act="' + btnAction + '" style="margin-top:12px">' + I.plus + esc(btnLabel) + '</button>' : '') +
  '</div>';

/* ================= TODAY view ================= */
function renderToday() {
  const v = $('#view-today');
  const sel = pdk(selK);
  const isToday = selK === todayK();
  const dateLabel = cap(WD_FULL[sel.getDay()]) + ', ' + sel.getDate() + ' ' + MONTHS_G[sel.getMonth()];

  const habits = db.habits.filter((h) => isSched(h, sel)).sort((a, b) => a.createdAt - b.createdAt);
  const steps = stepsForDay(selK);
  const pendingSteps = steps.overdue.concat(steps.pending);
  const doneCount = habits.filter((h) => isChecked(h, selK)).length + steps.done.length;
  const total = habits.length + pendingSteps.length + steps.done.length;
  const pct = total ? Math.round(doneCount / total * 100) : 0;

  let html = '<div class="page-top"><div class="brand">Шаг за шагом</div>' +
    '<div class="h-sub">Твои цели и маленькие шаги к ним</div></div>' +
    '<div class="datebar">' +
    '<button class="icon-btn" id="day-prev">' + I.chevL + '</button>' +
    '<div><div class="date-label">' + esc(dateLabel) + '</div>' +
    (isToday ? '<div class="date-sub" style="text-align:center">Сегодня</div>' : '') +
    '</div>' +
    '<button class="icon-btn" id="day-next"' + (isToday ? ' disabled' : '') + '>' + I.chevR + '</button>' +
    '</div>' +
    (!isToday ? '<button class="back-today" id="back-today">Вернуться к сегодня</button>' : '');

  html += '<div class="segmented">' +
    '<button data-sub="tasks" class="' + (sub === 'tasks' ? 'active' : '') + '">Задачи' + (pendingSteps.length ? ' · ' + pendingSteps.length : '') + '</button>' +
    '<button data-sub="habits" class="' + (sub === 'habits' ? 'active' : '') + '">Привычки' + (habits.length ? ' · ' + habits.length : '') + '</button>' +
    '</div>';

  if (sub === 'tasks') {
    html += '<div class="card progress-card">' + ringSvg(pct, 64) +
      '<div class="info"><div class="pc-title">' + doneCount + ' из ' + total + ' выполнено</div>' +
      '<div class="pc-sub">' + (total ? 'Прогресс за день обновляется автоматически' : 'На этот день планов нет') + '</div></div></div>';

    html += '<div class="sec-title"><span>Активные цели</span></div>';
    if (db.goals.length) {
      html += '<div class="carousel">' + db.goals.map((g) => {
        const p = goalProgress(g);
        return '<button class="goal-card" data-goal="' + g.id + '" style="--gc:' + colorOf(g) + '">' +
          '<div class="goal-title">' + esc(g.title) + '</div>' +
          '<div class="pbar"><i style="width:' + p + '%"></i></div>' +
          '<div class="pbar-meta"><span>' + p + '%</span><span>' +
          (g.deadline ? 'до ' + fmtDay(g.deadline) : 'без дедлайна') + '</span></div></button>';
      }).join('') + '</div>';
    } else {
      html += emptyBlock(I.target, 'Целей пока нет', 'Создайте первую цель и привяжите к ней привычки', 'Новая цель', 'new-goal');
    }

    html += '<div class="sec-title"><span>Задачи</span></div>';
    let tasksHtml = '';
    if (steps.overdue.length) {
      tasksHtml += steps.overdue.map((s) => stepRow(s, true)).join('');
    }
    if (steps.pending.length) {
      tasksHtml += steps.pending.map((s) => stepRow(s, false)).join('');
    }
    if (steps.done.length) {
      tasksHtml += steps.done.map((s) => stepRow(s, false, true)).join('');
    }
    html += tasksHtml || emptyBlock(I.clock, isToday ? 'Задач на сегодня нет' : 'Задач на этот день нет', 'Добавьте разовую задачу по кнопке внизу', isToday ? 'Новая задача' : '', isToday ? 'new-step' : '');

    html += '<div style="height:8px"></div>';
  } else {
    html += '<div class="card progress-card">' + ringSvg(total ? Math.round(habits.filter((h) => isChecked(h, selK)).length / Math.max(1, habits.length) * 100) : 0, 64) +
      '<div class="info"><div class="pc-title">Привычки на день</div>' +
      '<div class="pc-sub">' + habits.filter((h) => isChecked(h, selK)).length + ' из ' + habits.length + ' отмечено</div></div></div>';

    html += '<div class="sec-title"><span>Чек-лист</span></div>';
    html += habits.length
      ? habits.map((h) => habitRow(h, sel)).join('')
      : emptyBlock(I.sparkle, 'Привычек на этот день нет', 'Привычки повторяются ежедневно или в выбранные дни', 'Новая привычка', 'new-habit');
    html += '<div style="height:8px"></div>';
  }

  v.innerHTML = html;

  $('#day-prev').addEventListener('click', () => { const d = pdk(selK); d.setDate(d.getDate() - 1); selK = dk(d); renderToday(); });
  const nx = $('#day-next');
  if (nx) nx.addEventListener('click', () => { const d = pdk(selK); d.setDate(d.getDate() + 1); selK = dk(d); renderToday(); });
  const bt = $('#back-today');
  if (bt) bt.addEventListener('click', () => { selK = todayK(); renderToday(); });

  $$('#view-today .segmented button').forEach((b) => b.addEventListener('click', () => { sub = b.dataset.sub; renderToday(); }));
  $$('#view-today [data-goal]').forEach((b) => b.addEventListener('click', () => openGoalDetail(b.dataset.goal)));
  $$('#view-today [data-act]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.act === 'new-goal') openGoalSheet();
    if (b.dataset.act === 'new-step') openStepSheet();
    if (b.dataset.act === 'new-habit') openHabitSheet();
  }));
  $$('#view-today .cbx[data-h]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); toggleHabit(b.dataset.h); }));
  $$('#view-today .cbx[data-scbx]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const s = db.steps.find((x) => x.id === b.dataset.scbx);
    if (!s) return;
    toggleStep(s.id, !s.done);
    renderToday();
  }));
  $$('#view-today .row[data-task]').forEach((r) => r.addEventListener('click', () => openTaskDetail(r.dataset.task)));
  $$('#view-today .row[data-hrow]').forEach((r) => r.addEventListener('click', () => openHabitSheet(r.dataset.hrow)));
}

function stepRow(s, isOverdue, isDone) {
  const g = getGoal(s.goalId);
  return '<div class="row" data-task="' + s.id + '">' +
    '<div class="cbx ' + (s.done ? 'on' : '') + '" data-scbx="' + s.id + '">' + I.check + '</div>' +
    '<div class="grow"><div class="row-title' + (s.done ? ' done' : '') + '">' + esc(s.title) + '</div>' +
    '<div class="row-sub">' +
    (g ? '<span class="dot" style="background:' + colorOf(g) + '"></span>' + esc(g.title) : '<span>Без цели</span>') +
    (s.due ? '<span class="chip">' + fmtDay(s.due) + '</span>' : '') +
    (isOverdue && !s.done ? '<span class="chip red">Просрочено</span>' : '') +
    '</div></div></div>';
}

function habitRow(h, sel) {
  const g = getGoal(h.goalId);
  const on = isChecked(h, selK);
  const st = habitStreak(h);
  return '<div class="row" data-hrow="' + h.id + '">' +
    '<div class="cbx ' + (on ? 'on' : '') + '" data-h="' + h.id + '">' + I.check + '</div>' +
    '<div class="grow"><div class="row-title' + (on ? ' done' : '') + '">' + esc(h.title) + '</div>' +
    '<div class="row-sub">' +
    (g ? '<span class="dot" style="background:' + colorOf(g) + '"></span>' + esc(g.title) : '') +
    '<span>' + schedLabel(h) + '</span>' +
    '</div></div>' +
    (st > 0 ? '<div class="row-act"><span class="streak">' + I.flame + st + '</span></div>' : '') +
    '</div>';
}

function toggleHabit(id) {
  const h = db.habits.find((x) => x.id === id);
  if (!h) return;
  if (selK > todayK()) { toast('Нельзя отмечать будущие дни'); return; }
  if (!db.checks[selK]) db.checks[selK] = {};
  if (db.checks[selK][id]) delete db.checks[selK][id];
  else db.checks[selK][id] = true;
  if (!Object.keys(db.checks[selK]).length) delete db.checks[selK];
  saveDB();
  renderToday();
}

function toggleStep(id, state) {
  const s = db.steps.find((x) => x.id === id);
  if (!s) return;
  s.done = state;
  s.doneAt = state ? Date.now() : null;
  saveDB();
}

/* ================= GOALS view ================= */
function renderGoals() {
  const v = $('#view-goals');
  let html = '<div class="page-top"><div class="h1">Цели</div><div class="h-sub">' +
    db.goals.length + ' ' + plural(db.goals.length, ['цель', 'цели', 'целей']) + '</div></div>' +
    '<div style="height:14px"></div>';

  if (!db.goals.length) {
    html += emptyBlock(I.target, 'Целей пока нет', 'Цель — это большой результат. К ней привязываются привычки и разовые задачи.', 'Создать цель', 'new-goal');
  } else {
    html += db.goals.slice().sort((a, b) => b.createdAt - a.createdAt).map((g) => {
      const p = goalProgress(g);
      const hs = goalHabits(g).length, ss = goalSteps(g).length;
      let dl = '';
      if (g.deadline) {
        const days = Math.ceil((pdk(g.deadline) - pdk(todayK())) / 86400000);
        dl = days > 0
          ? '<span class="chip' + (days <= 7 ? ' red' : '') + '">осталось ' + days + ' ' + plural(days, ['день', 'дня', 'дней']) + '</span>'
          : '<span class="chip red">дедлайн прошёл</span>';
      }
      return '<button class="goal-row" data-goal="' + g.id + '" style="--gc:' + colorOf(g) + '">' +
        '<div class="goal-row-top"><b>' + esc(g.title) + '</b><span class="pct">' + p + '%</span></div>' +
        '<div class="pbar"><i style="width:' + p + '%"></i></div>' +
        '<div class="pbar-meta"><span>' + hs + ' ' + plural(hs, ['привычка', 'привычки', 'привычек']) + ' · ' + ss + ' ' + plural(ss, ['задача', 'задачи', 'задач']) + '</span><span>' +
        (g.deadline ? 'до ' + fmtDay(g.deadline) : 'без дедлайна') + '</span></div>' +
        (dl ? '<div style="margin-top:8px">' + dl + '</div>' : '') +
        '</button>';
    }).join('');
  }
  v.innerHTML = html;
  $$('#view-goals [data-goal]').forEach((b) => b.addEventListener('click', () => openGoalDetail(b.dataset.goal)));
  $$('#view-goals [data-act]').forEach((b) => b.addEventListener('click', () => openGoalSheet()));
}

function openGoalDetail(id) {
  const g = getGoal(id);
  if (!g) return;
  const hs = goalHabits(g).sort((a, b) => a.createdAt - b.createdAt);
  const ss = goalSteps(g).sort((a, b) => (a.done - b.done) || (a.createdAt - b.createdAt));
  const p = goalProgress(g);
  const col = colorOf(g);

  let html = sheetHead('Цель') +
    '<div class="gd-hero" style="--gc:' + col + '">' +
    '<div class="gd-title">' + esc(g.title) + '</div>' +
    '<div class="gd-meta">' +
    '<span>' + p + '% выполнено</span>' +
    (g.deadline ? '<span>до ' + fmtDay(g.deadline) + '</span>' : '<span>без дедлайна</span>') +
    '<span>создана ' + fmtDay(dk(new Date(g.createdAt))) + '</span>' +
    '</div></div>';

  if (g.motivation) {
    const longMot = g.motivation.length > 240;
    html += '<div class="gd-quote' + (longMot ? ' clamped' : '') + '" id="gd-motivation">' + esc(g.motivation) + '</div>' +
      (longMot ? '<button class="mot-toggle" id="gd-mot-toggle">Читать полностью</button>' : '');
  }

  html += '<div class="pbar" style="margin-bottom:4px"><i style="width:' + p + '%"></i></div>';

  html += '<div class="list-head"><b>Привычки · ' + hs.length + '</b>' +
    '<button class="btn-mini" id="gd-add-habit">' + I.plus + 'Добавить</button></div>';
  html += hs.length
    ? hs.map((h) => '<div class="row">' +
      '<div class="grow"><div class="row-title">' + esc(h.title) + '</div>' +
      '<div class="row-sub"><span>' + schedLabel(h) + '</span>' +
      (habitStreak(h) > 0 ? '<span class="streak">' + I.flame + habitStreak(h) + '</span>' : '') +
      '</div></div>' +
      '<button class="row-act" data-edit-h="' + h.id + '">' + I.pencil + '</button>' +
      '<button class="row-act" data-del-h="' + h.id + '">' + I.trash + '</button></div>').join('')
    : '<div class="info-card" style="margin-bottom:8px">Пока нет привычек, привязанных к этой цели.</div>';

  html += '<div class="list-head"><b>Задачи · ' + ss.length + '</b>' +
    '<button class="btn-mini" id="gd-add-step">' + I.plus + 'Добавить</button></div>';
  html += ss.length
    ? ss.map((s) => '<div class="row">' +
      '<div class="cbx ' + (s.done ? 'on' : '') + '" data-s="' + s.id + '">' + I.check + '</div>' +
      '<div class="grow"><div class="row-title' + (s.done ? ' done' : '') + '">' + esc(s.title) + '</div>' +
      (s.due ? '<div class="row-sub"><span class="chip' + (!s.done && s.due < todayK() ? ' red' : '') + '">' + fmtDay(s.due) + '</span></div>' : '') +
      '</div>' +
      '<button class="row-act" data-edit-s="' + s.id + '">' + I.pencil + '</button>' +
      '<button class="row-act" data-del-s="' + s.id + '">' + I.trash + '</button></div>').join('')
    : '<div class="info-card" style="margin-bottom:8px">Пока нет разовых задач.</div>';

  html += '<div style="height:10px"></div>' +
    '<button class="btn btn-ghost" id="gd-edit">' + I.pencil + 'Изменить цель</button>' +
    '<button class="btn btn-danger" id="gd-del">' + I.trash + 'Удалить цель</button>';

  openSheet(html);

  const mt = $('#gd-mot-toggle');
  if (mt) mt.addEventListener('click', () => {
    const collapsed = $('#gd-motivation').classList.toggle('clamped');
    mt.textContent = collapsed ? 'Читать полностью' : 'Свернуть';
  });
  $('#gd-add-habit').addEventListener('click', () => openHabitSheet(null, g.id));
  $('#gd-add-step').addEventListener('click', () => openStepSheet(null, g.id));
  $('#gd-edit').addEventListener('click', () => openGoalSheet(g));
  $('#gd-del').addEventListener('click', () => {
    openConfirm('Удалить цель?', 'Цель «' + g.title + '» и все её привычки и задачи будут удалены безвозвратно.', 'Удалить', () => {
      const hIds = goalHabits(g).map((h) => h.id);
      const sIds = goalSteps(g).map((s) => s.id);
      db.goals = db.goals.filter((x) => x.id !== g.id);
      db.habits = db.habits.filter((h) => !hIds.includes(h.id));
      db.steps = db.steps.filter((s) => !sIds.includes(s.id));
      Object.keys(db.checks).forEach((k) => {
        hIds.forEach((id) => delete db.checks[k][id]);
        if (!Object.keys(db.checks[k]).length) delete db.checks[k];
      });
      saveDB();
      renderAll();
      toast('Цель удалена');
    });
  });
  $$('#sheet-wrap [data-s]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const s = db.steps.find((x) => x.id === b.dataset.s);
    if (!s) return;
    toggleStep(s.id, !s.done);
    openGoalDetail(g.id);
  }));
  $$('#sheet-wrap [data-edit-h]').forEach((b) => b.addEventListener('click', () => openHabitSheet(db.habits.find((h) => h.id === b.dataset.editH), g.id)));
  $$('#sheet-wrap [data-del-h]').forEach((b) => b.addEventListener('click', () => {
    const h = db.habits.find((x) => x.id === b.dataset.delH);
    if (!h) return;
    openConfirm('Удалить привычку?', 'Привычка «' + h.title + '» и все отметки будут удалены.', 'Удалить', () => {
      db.habits = db.habits.filter((x) => x.id !== h.id);
      Object.keys(db.checks).forEach((k) => { delete db.checks[k][h.id]; if (!Object.keys(db.checks[k]).length) delete db.checks[k]; });
      saveDB();
      renderAll();
      openGoalDetail(g.id);
    });
  }));
  $$('#sheet-wrap [data-edit-s]').forEach((b) => b.addEventListener('click', () => openStepSheet(db.steps.find((s) => s.id === b.dataset.editS), g.id)));
  $$('#sheet-wrap [data-del-s]').forEach((b) => b.addEventListener('click', () => {
    const s = db.steps.find((x) => x.id === b.dataset.delS);
    if (!s) return;
    openConfirm('Удалить задачу?', 'Задача «' + s.title + '» будет удалена.', 'Удалить', () => {
      db.steps = db.steps.filter((x) => x.id !== s.id);
      saveDB();
      renderAll();
      openGoalDetail(g.id);
    });
  }));
}

/* ================= STATS / ANALYTICS view ================= */
const SPHERE_SHORT = {
  health: 'Здоровье', career: 'Карьера', family: 'Отношения',
  growth: 'Рост', rest: 'Отдых', home: 'Дом'
};
const COL_CURRENT = '#C4704E';
const COL_PREV = '#6E82B0';
const MOOD_LABELS = { 1: 'Тяжело', 2: 'Ниже нормы', 3: 'Ровно', 4: 'Хорошо', 5: 'Отлично' };
const ENERGY_LABELS = { 1: 'Очень низкая', 2: 'Низкая', 3: 'Средняя', 4: 'Бодрая', 5: 'Высокая' };

const latestAssessment = () => db.assessments.length
  ? db.assessments.slice().sort((a, b) => b.createdAt - a.createdAt)[0]
  : null;

function getDraftScores() {
  if (!draftScores) {
    const last = latestAssessment();
    draftScores = {};
    GOAL_COLORS.forEach((c) => {
      draftScores[c.id] = last && last.scores && last.scores[c.id] ? last.scores[c.id] : 5;
    });
  }
  return draftScores;
}

const avgScores = (scores) => {
  const vals = GOAL_COLORS.map((c) => scores[c.id] || 0);
  return vals.reduce((a, b) => a + b, 0) / vals.length;
};

function renderStats() {
  const v = $('#view-stats');
  let html = '<div class="page-top"><div class="h1">Аналитика</div>' +
    '<div class="h-sub">Баланс сфер жизни и ваш прогресс</div></div>' +
    '<div class="segmented">' +
    '<button data-sview="prog" class="' + (statsView === 'prog' ? 'active' : '') + '">Прогресс</button>' +
    '<button data-sview="diag" class="' + (statsView === 'diag' ? 'active' : '') + '">Баланс</button>' +
    '<button data-sview="review" class="' + (statsView === 'review' ? 'active' : '') + '">Итоги</button>' +
    '</div>';

  if (statsView === 'diag') html += diagHtml();
  else if (statsView === 'review') html += reviewHtml();
  else html += progHtml();

  v.innerHTML = html;
  $$('#view-stats [data-sview]').forEach((b) => b.addEventListener('click', () => {
    statsView = b.dataset.sview;
    renderStats();
  }));
  if (statsView === 'diag') bindDiag();
  else if (statsView === 'review') bindReview();
  else bindProg();
}

/* ---------- Period Reviews (Monthly & Quarterly) ---------- */
const reviewKey = (kind, year, part) => (kind === 'month' ? 'm-' : 'q-') + year + '-' + part;
const MONTHS_FULL = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

function reviewPeriod() {
  const y = reviewCursor.year;
  let start, end, title, nextLabel;
  if (reviewKind === 'month') {
    const m = reviewCursor.month;
    start = new Date(y, m - 1, 1);
    end = new Date(y, m, 0);
    title = MONTHS_FULL[m - 1] + ' ' + y;
    nextLabel = 'следующий месяц';
  } else {
    const q = reviewCursor.quarter;
    start = new Date(y, (q - 1) * 3, 1);
    end = new Date(y, q * 3, 0);
    title = q + ' квартал ' + y;
    nextLabel = 'следующий квартал';
  }
  const key = reviewKey(reviewKind, y, reviewKind === 'month' ? reviewCursor.month : reviewCursor.quarter);
  return { key, start, end, startK: dk(start), endK: dk(end), title, nextLabel };
}

function reviewStats(start, end) {
  const startK = dk(start), endK = dk(end), tK = todayK();
  const effEndK = endK < tK ? endK : tK;
  const habitById = {};
  db.habits.forEach((h) => { habitById[h.id] = h; });
  const marksByHabit = {};
  let habitMarks = 0;
  Object.keys(db.checks).forEach((k) => {
    if (k >= startK && k <= endK) {
      Object.keys(db.checks[k]).forEach((hid) => {
        if (!habitById[hid]) return;
        habitMarks++;
        marksByHabit[hid] = (marksByHabit[hid] || 0) + 1;
      });
    }
  });
  const stepDoneIn = (s) => {
    if (!s.done) return false;
    const when = s.doneAt ? dk(new Date(s.doneAt)) : s.due;
    return !!when && when >= startK && when <= endK;
  };
  const stepMarks = db.steps.filter(stepDoneIn).length;

  let bestHabit = null;
  db.habits.forEach((h) => {
    const cdK = dk(new Date(h.createdAt));
    if (cdK > effEndK) return;
    const fromK = cdK > startK ? cdK : startK;
    const d = pdk(fromK), stop = pdk(effEndK);
    let planned = 0;
    while (d <= stop) {
      if (isSched(h, d)) planned++;
      d.setDate(d.getDate() + 1);
    }
    if (!planned) return;
    const done = marksByHabit[h.id] || 0;
    const rate = done / planned;
    if (!bestHabit || rate > bestHabit.rate || (rate === bestHabit.rate && done > bestHabit.done)) {
      bestHabit = { habit: h, done, planned, rate };
    }
  });

  const goals = db.goals.map((g) => {
    const hIds = goalHabits(g).map((h) => h.id);
    const hDone = hIds.reduce((sum, id) => sum + (marksByHabit[id] || 0), 0);
    const sDone = goalSteps(g).filter(stepDoneIn).length;
    return { goal: g, hDone, sDone, pct: goalProgress(g) };
  });
  return { habitMarks, stepMarks, bestHabit, goals };
}

function getReviewDraft(key) {
  if (!reviewDrafts[key]) {
    const saved = db.reviews[key];
    reviewDrafts[key] = saved
      ? { wins: saved.wins || '', joy: saved.joy || '', lessons: saved.lessons || '', focus: saved.focus || '', satisfaction: saved.satisfaction || 8 }
      : { wins: '', joy: '', lessons: '', focus: '', satisfaction: 8 };
  }
  return reviewDrafts[key];
}

function reviewHtml() {
  const p = reviewPeriod();
  const saved = db.reviews[p.key];
  const draft = getReviewDraft(p.key);
  const st = reviewStats(p.start, p.end);
  const thisYear = new Date().getFullYear();
  const years = [];
  for (let y = thisYear + 1; y >= 2023; y--) years.push(y);

  let html = '<div class="segmented" style="margin-top:0">' +
    '<button data-rkind="month" class="' + (reviewKind === 'month' ? 'active' : '') + '">Месяц</button>' +
    '<button data-rkind="quarter" class="' + (reviewKind === 'quarter' ? 'active' : '') + '">Квартал</button></div>';

  html += '<div class="rev-nav">' +
    '<button class="rev-arrow" id="rev-prev" aria-label="Предыдущий период">' + I.chevL + '</button>' +
    '<div class="rev-nav-mid">' +
    (reviewKind === 'month'
      ? '<select id="rev-month" aria-label="Месяц">' + MONTHS_FULL.map((m, i) => '<option value="' + (i + 1) + '"' + (reviewCursor.month === i + 1 ? ' selected' : '') + '>' + m + '</option>').join('') + '</select>'
      : '<select id="rev-quarter" aria-label="Квартал">' + [1, 2, 3, 4].map((q) => '<option value="' + q + '"' + (reviewCursor.quarter === q ? ' selected' : '') + '>Q' + q + '</option>').join('') + '</select>') +
    '<select id="rev-year" aria-label="Год">' + years.map((y) => '<option value="' + y + '"' + (reviewCursor.year === y ? ' selected' : '') + '>' + y + '</option>').join('') + '</select>' +
    '</div>' +
    '<button class="rev-arrow" id="rev-next" aria-label="Следующий период">' + I.chevR + '</button></div>';

  const savedKeys = Object.keys(db.reviews).sort((a, b) => {
    const ra = db.reviews[a], rb = db.reviews[b];
    return rb.year - ra.year || (rb.month || rb.quarter * 3) - (ra.month || ra.quarter * 3);
  });
  if (savedKeys.length) {
    html += '<div class="rev-archive">' + savedKeys.map((k) => {
      const r = db.reviews[k];
      const lbl = r.kind === 'month' ? MONTHS_FULL[(r.month || 1) - 1].slice(0, 3) + '. ' + r.year : 'Q' + r.quarter + ' ' + r.year;
      return '<button class="rev-chip' + (k === p.key ? ' on' : '') + '" data-rkey="' + k + '">' + lbl + '</button>';
    }).join('') + '</div>';
  }

  html += '<div class="rev-status">' +
    (saved ? 'Итоги сохранены · ' + fmtDT(saved.updatedAt) : 'Черновик за ' + p.title) + '</div>';

  html += '<div class="stat-row">' +
    '<div class="stat-cell"><div class="stat-num green">' + st.habitMarks + '</div><div class="stat-lbl">отметок привычек</div></div>' +
    '<div class="stat-cell"><div class="stat-num green">' + st.stepMarks + '</div><div class="stat-lbl">шагов к целям</div></div></div>';

  if (st.bestHabit) {
    const bh = st.bestHabit;
    html += '<div class="card rev-best"><div class="rev-best-ic">' + I.flame + '</div><div class="grow">' +
      '<div class="rev-best-lbl">Самая стабильная привычка периода</div>' +
      '<div class="rev-best-title">' + esc(bh.habit.title) + '</div>' +
      '<div class="rev-best-sub">' + bh.done + ' из ' + bh.planned + ' запланированных дней · ' + Math.round(bh.rate * 100) + '%</div>' +
      '</div></div>';
  }

  html += '<div class="sec-title"><span>Продвижение по целям за ' + p.title + '</span></div>';
  if (!st.goals.length) {
    html += '<div class="info-card" style="margin-bottom:12px">Целей пока нет. Создайте цель во вкладке «Цели», и здесь появится сводка по ней.</div>';
  } else {
    html += '<div class="card">' + st.goals.map((x) => {
      const col = colorOf(x.goal);
      return '<div class="rev-goal-row" style="--gc:' + col + '">' +
        '<div class="spr-top"><span class="dot" style="background:' + col + '"></span><div class="grow">' + esc(x.goal.title) + '</div><span>' + x.pct + '%</span></div>' +
        '<div class="pbar"><i style="width:' + x.pct + '%"></i></div>' +
        '<div class="rev-goal-meta">' + x.hDone + ' ' + plural(x.hDone, ['отметка', 'отметки', 'отметок']) + ' привычек · ' + x.sDone + ' ' + plural(x.sDone, ['шаг', 'шага', 'шагов']) + ' выполнено</div>' +
        '</div>';
    }).join('') + '</div>';
  }

  const qs = [
    { id: 'wins', label: 'Мои главные победы и шаги к целям за этот период (чем я горжусь?)' },
    { id: 'joy', label: 'Моменты счастья, ресурса и состояния «здесь и сейчас», которые запомнились' },
    { id: 'lessons', label: 'Что давалось непросто и какой бережный вывод я из этого беру?' },
    { id: 'focus', label: 'Мой главный фокус и одно желание на ' + p.nextLabel }
  ];
  qs.forEach((q, i) => {
    html += '<div class="sec-title"><span>' + (i + 1) + '. Рефлексия</span></div>' +
      '<div class="card rev-q"><label for="rev-' + q.id + '">' + q.label + '</label>' +
      '<textarea id="rev-' + q.id + '" class="review-ta" data-rfield="' + q.id + '" rows="4" maxlength="4000" placeholder="Напишите свободно, без оценки и спешки…">' + esc(draft[q.id]) + '</textarea></div>';
  });

  html += '<div class="card rev-sat"><div class="spr-top"><div class="grow">Общая оценка удовлетворённости периодом</div>' +
    '<span class="rev-sat-val" id="rev-sat-val">' + draft.satisfaction + '/10</span></div>' +
    '<input type="range" class="sphere-range" id="rev-sat" min="1" max="10" step="1" value="' + draft.satisfaction + '">' +
    '<div class="range-scale"><span>1 — едва</span><span>10 — вполне довольна</span></div></div>' +
    '<button class="btn btn-primary" id="rev-save">Сохранить итоги периода</button>';
  return html;
}

function bindReview() {
  $$('#view-stats [data-rkind]').forEach((b) => b.addEventListener('click', () => {
    reviewKind = b.dataset.rkind;
    renderStats();
  }));
  const shiftPeriod = (dir) => {
    if (reviewKind === 'month') {
      let m = reviewCursor.month + dir, y = reviewCursor.year;
      if (m < 1) { m = 12; y--; }
      if (m > 12) { m = 1; y++; }
      reviewCursor.month = m; reviewCursor.year = y;
    } else {
      let q = reviewCursor.quarter + dir, y = reviewCursor.year;
      if (q < 1) { q = 4; y--; }
      if (q > 4) { q = 1; y++; }
      reviewCursor.quarter = q; reviewCursor.year = y;
    }
    renderStats();
  };
  $('#rev-prev').addEventListener('click', () => shiftPeriod(-1));
  $('#rev-next').addEventListener('click', () => shiftPeriod(1));
  if ($('#rev-month')) $('#rev-month').addEventListener('change', (e) => { reviewCursor.month = +e.target.value; renderStats(); });
  if ($('#rev-quarter')) $('#rev-quarter').addEventListener('change', (e) => { reviewCursor.quarter = +e.target.value; renderStats(); });
  $('#rev-year').addEventListener('change', (e) => { reviewCursor.year = +e.target.value; renderStats(); });
  $$('#view-stats [data-rkey]').forEach((b) => b.addEventListener('click', () => {
    const r = db.reviews[b.dataset.rkey];
    if (!r) return;
    reviewKind = r.kind;
    reviewCursor.year = r.year;
    if (r.kind === 'month') reviewCursor.month = r.month;
    else reviewCursor.quarter = r.quarter;
    renderStats();
  }));

  $$('#view-stats [data-rfield]').forEach((ta) => {
    const autoGrow = () => {
      if (ta.scrollHeight) ta.style.height = Math.min(Math.max(ta.scrollHeight + 2, 104), 300) + 'px';
    };
    ta.addEventListener('input', () => {
      reviewDrafts[reviewPeriod().key][ta.dataset.rfield] = ta.value;
      autoGrow();
    });
    autoGrow();
  });

  const sat = $('#rev-sat');
  sat.addEventListener('input', () => {
    reviewDrafts[reviewPeriod().key].satisfaction = +sat.value;
    $('#rev-sat-val').textContent = sat.value + '/10';
  });

  $('#rev-save').addEventListener('click', () => {
    const p = reviewPeriod();
    const d = getReviewDraft(p.key);
    db.reviews[p.key] = {
      kind: reviewKind,
      year: reviewCursor.year,
      month: reviewKind === 'month' ? reviewCursor.month : undefined,
      quarter: reviewKind === 'quarter' ? reviewCursor.quarter : undefined,
      wins: d.wins.trim(),
      joy: d.joy.trim(),
      lessons: d.lessons.trim(),
      focus: d.focus.trim(),
      satisfaction: +d.satisfaction,
      updatedAt: Date.now()
    };
    saveDB();
    renderStats();
    toast('Итоги за ' + p.title + ' сохранены');
  });
}

/* ---------- Self-diagnostics (Wheel of Balance) ---------- */
function radarSvg(current, prev) {
  const W = 340, H = 280, cx = 170, cy = 142, R = 84;
  const pt = (i, r) => {
    const ang = -Math.PI / 2 + i * Math.PI / 3;
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  };
  const poly = (scores, maxR) => GOAL_COLORS.map((c, i) => {
    const val = Math.max(0.6, Math.min(10, scores[c.id] || 0));
    return pt(i, maxR * val / 10).join(',');
  }).join(' ');

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Колесо баланса сфер жизни">';
  [2, 4, 6, 8, 10].forEach((lv) => {
    const pts = GOAL_COLORS.map((_, i) => pt(i, R * lv / 10).join(',')).join(' ');
    s += '<polygon points="' + pts + '" fill="none" stroke="var(--line)" stroke-width="1"/>';
  });
  GOAL_COLORS.forEach((_, i) => {
    const p = pt(i, R);
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>';
  });

  if (prev) {
    s += '<polygon points="' + poly(prev, R) + '" fill="rgba(110,130,176,.08)" stroke="' + COL_PREV + '" stroke-width="2" stroke-linejoin="round"/>';
    GOAL_COLORS.forEach((c, i) => {
      const p = pt(i, R * (prev[c.id] || 0) / 10);
      s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" fill="' + COL_PREV + '" stroke="#FFFFFF" stroke-width="1.5"/>';
    });
  }

  s += '<polygon points="' + poly(current, R) + '" fill="rgba(196,112,78,.13)" stroke="' + COL_CURRENT + '" stroke-width="2.5" stroke-linejoin="round"/>';
  GOAL_COLORS.forEach((c, i) => {
    const p = pt(i, R * (current[c.id] || 0) / 10);
    s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4.5" fill="' + COL_CURRENT + '" stroke="#FFFFFF" stroke-width="2"/>';
  });

  GOAL_COLORS.forEach((c, i) => {
    const lp = pt(i, R + 20);
    let anchor = 'middle', dx = 0;
    if (i === 1 || i === 2) { anchor = 'start'; dx = 4; }
    if (i === 4 || i === 5) { anchor = 'end'; dx = -4; }
    const dy = i === 0 ? -4 : (i === 3 ? 8 : 4);
    const x = (lp[0] + dx).toFixed(1), y = (lp[1] + dy).toFixed(1);
    s += '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="11.5" font-weight="600" fill="#7A7267">' +
      '<tspan x="' + x + '">' + SPHERE_SHORT[c.id] + '</tspan>' +
      '<tspan x="' + x + '" dy="13" font-size="12" font-weight="800" fill="#2D2A26">' + (current[c.id] || 0) + '</tspan></text>';
  });
  return s + '</svg>';
}

function harmonyChartSvg(list) {
  if (!list.length) return '';
  const W = 340, H = 168, pl = 26, pr = 28, pt = 20, pb = 28;
  const pw = W - pl - pr, ph = H - pt - pb;
  const x = (i) => list.length === 1 ? pl + pw / 2 : pl + pw * (i / (list.length - 1));
  const y = (v) => pt + ph * (1 - v / 10);

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Динамика гармонии жизни">';
  [0, 5, 10].forEach((lv) => {
    s += '<line x1="' + pl + '" y1="' + y(lv) + '" x2="' + (W - pr) + '" y2="' + y(lv) + '" stroke="var(--line)" stroke-width="1"/>' +
      '<text x="' + (pl - 7) + '" y="' + (y(lv) + 3.5) + '" text-anchor="end" font-size="10" fill="#A89F91">' + lv + '</text>';
  });
  const pts = list.map((a, i) => x(i).toFixed(1) + ',' + y(a.avg).toFixed(1));
  if (list.length > 1) {
    const area = 'M' + x(0) + ',' + y(0) + ' L' + pts.join(' L') + ' L' + x(list.length - 1) + ',' + y(0) + ' Z';
    s += '<path d="' + area + '" fill="rgba(196,112,78,.08)"/>';
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + COL_CURRENT + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  list.forEach((a, i) => {
    const px = x(i).toFixed(1), py = y(a.avg).toFixed(1);
    if (i === list.length - 1 || list.length <= 6) {
      s += '<circle cx="' + px + '" cy="' + py + '" r="4" fill="' + COL_CURRENT + '" stroke="#FFFFFF" stroke-width="2"/>';
    }
    if (i === list.length - 1) {
      s += '<text x="' + px + '" y="' + (py - 10) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2D2A26">' + a.avg.toFixed(1) + '</text>';
    }
    s += '<circle cx="' + px + '" cy="' + py + '" r="13" fill="transparent" class="hit-pt" data-i="' + i + '"><title>' + fmtDay(dk(new Date(a.createdAt))) + ': ' + a.avg.toFixed(1) + ' / 10</title></circle>';
  });
  const firstD = new Date(list[0].createdAt), lastD = new Date(list[list.length - 1].createdAt);
  const fLbl = list.length === 1 ? '' : firstD.getDate() + ' ' + MONTHS_G[firstD.getMonth()];
  const lLbl = lastD.getDate() + ' ' + MONTHS_G[lastD.getMonth()];
  s += '<text x="' + pl + '" y="' + (H - 6) + '" text-anchor="start" font-size="10" fill="#A89F91">' + fLbl + '</text>' +
    '<text x="' + (W - pr) + '" y="' + (H - 6) + '" text-anchor="end" font-size="10" fill="#A89F91">' + lLbl + '</text>';
  return s + '</svg>';
}

function diagHtml() {
  const scores = getDraftScores();
  const avg = avgScores(scores);
  const last = latestAssessment();
  const prevList = db.assessments.slice().sort((a, b) => b.createdAt - a.createdAt);
  const compareTarget = prevList.length > 1 ? prevList[1] : null;
  const showCompare = comparePrev && compareTarget;

  let weakest = GOAL_COLORS[0];
  GOAL_COLORS.forEach((c) => { if ((scores[c.id] || 0) < (scores[weakest.id] || 0)) weakest = c; });

  let html = '<div class="card">' +
    '<div class="hero-harmony">' +
    '<div class="hh-fig" id="hh-avg">' + avg.toFixed(1) + '<span> / 10</span></div>' +
    '<div class="hh-info"><div class="hh-title">Гармония жизни</div>' +
    '<div class="hh-sub">' + (last ? 'Последний замер: ' + fmtDay(dk(new Date(last.createdAt))) : 'Перемещайте ползунки и сохраните первый замер') + '</div>' +
    '<div class="meter"><i id="hh-meter" style="width:' + (avg * 10) + '%"></i></div></div></div></div>';

  html += '<div class="card">' +
    '<div class="sec-title" style="margin-top:0"><span>Баланс сфер</span>' +
    (compareTarget ? '<label class="check-row"><input type="checkbox" id="cmp-toggle"' + (comparePrev ? ' checked' : '') + '>С прошлым</label>' : '') +
    '</div>' +
    '<div class="chart-box" id="radar-box">' + radarSvg(scores, showCompare ? compareTarget.scores : null) + '</div>' +
    '<div class="chart-legend">' +
    '<span class="lg"><i style="background:' + COL_CURRENT + '"></i>Текущая оценка</span>' +
    (showCompare ? '<span class="lg"><i style="background:' + COL_PREV + '"></i>Прошлый замер · ' + fmtDay(dk(new Date(compareTarget.createdAt))) + '</span>' : '') +
    '</div>' +
    '<div class="sphere-list">';

  GOAL_COLORS.forEach((c) => {
    const val = scores[c.id] || 5;
    const old = compareTarget ? compareTarget.scores[c.id] : null;
    const diff = old != null ? val - old : 0;
    const deltaHtml = diff > 0 ? '<span class="sph-delta">+' + diff + '</span>'
      : diff < 0 ? '<span class="sph-delta neg">−' + Math.abs(diff) + '</span>' : '';
    html += '<div class="sphere-item">' +
      '<div class="sph-head"><span class="dot" style="background:' + c.v + '"></span>' +
      '<span class="sph-name">' + esc(c.label) + '</span>' +
      '<span class="sph-val"><b id="sv-' + c.id + '">' + val + '</b> <span>/ 10</span>' + deltaHtml + '</span></div>' +
      '<input type="range" class="sphere-range" min="1" max="10" step="1" value="' + val + '" data-sphere="' + c.id + '" aria-label="' + esc(c.label) + '">' +
      '<div class="range-scale"><span>1</span><span>10</span></div></div>';
  });
  html += '</div></div>';

  html += '<div class="weak-card">' +
    '<b>Больше внимания просит: «' + esc(weakest.label) + '» · ' + (scores[weakest.id] || 0) + '/10</b>' +
    '<p>Небольшая конкретная цель и одна привычка помогут мягко подтянуть эту сферу.</p>' +
    '<button class="btn-mini" id="weak-goal">' + I.plus + 'Создать цель для этой сферы</button></div>';

  html += '<button class="btn btn-primary" id="save-assess" style="margin-bottom:14px">Сохранить замер</button>';

  if (prevList.length) {
    const series = prevList.slice().reverse().map((a) => ({ createdAt: a.createdAt, avg: avgScores(a.scores) }));
    html += '<div class="card"><div class="hm-head"><div class="hm-month">Динамика гармонии</div>' +
      '<span class="chip green">' + prevList.length + ' ' + plural(prevList.length, ['замер', 'замера', 'замеров']) + '</span></div>' +
      '<div class="chart-box" id="harmony-box">' + harmonyChartSvg(series) + '<div class="chart-tip" id="harmony-tip"></div></div></div>';

    html += '<div class="sec-title"><span>История замеров</span></div>';
    html += prevList.map((a, idx) => {
      const av = avgScores(a.scores);
      const old = prevList[idx + 1];
      const diff = old ? av - avgScores(old.scores) : null;
      const dHtml = diff !== null && Math.abs(diff) >= 0.05
        ? '<span class="chip ' + (diff > 0 ? 'green' : 'red') + '">' + (diff > 0 ? '+' : '−') + Math.abs(diff).toFixed(1) + '</span>'
        : '';
      return '<div class="row"><div class="grow"><div class="row-title">' + fmtDay(dk(new Date(a.createdAt))) + '</div>' +
        '<div class="row-sub"><span>' + av.toFixed(1) + ' / 10</span>' + dHtml + '</div></div>' +
        '<button class="row-act" data-load-a="' + a.id + '" aria-label="Открыть замер">' + I.pencil + '</button>' +
        '<button class="row-act" data-del-a="' + a.id + '" aria-label="Удалить замер">' + I.trash + '</button></div>';
    }).join('');
  } else {
    html += emptyBlock(I.sparkle, 'Пока нет сохранённых замеров', 'Оцените 6 сфер выше и нажмите «Сохранить замер» — через неделю или месяц вы увидите динамику и сравнение колёс.', '', '');
  }
  return html;
}

function refreshDiagCharts() {
  const scores = getDraftScores();
  const avg = avgScores(scores);
  const prevList = db.assessments.slice().sort((a, b) => b.createdAt - a.createdAt);
  const prev = comparePrev && prevList.length > 1 ? prevList[1].scores : null;
  const box = $('#radar-box');
  if (box) box.innerHTML = radarSvg(scores, prev);
  const avgEl = $('#hh-avg');
  if (avgEl) avgEl.innerHTML = avg.toFixed(1) + '<span> / 10</span>';
  const meter = $('#hh-meter');
  if (meter) meter.style.width = (avg * 10) + '%';

  let weakest = GOAL_COLORS[0];
  GOAL_COLORS.forEach((c) => { if ((scores[c.id] || 0) < (scores[weakest.id] || 0)) weakest = c; });
  const wb = $('#weak-goal');
  const wc = $('.weak-card b');
  if (wc) wc.textContent = 'Больше внимания просит: «' + weakest.label + '» · ' + (scores[weakest.id] || 0) + '/10';
}

function bindDiag() {
  $$('#view-stats [data-sphere]').forEach((r) => r.addEventListener('input', () => {
    const id = r.dataset.sphere;
    const val = Math.max(1, Math.min(10, +r.value));
    draftScores = Object.assign({}, getDraftScores(), { [id]: val });
    const lbl = $('#sv-' + id);
    if (lbl) lbl.textContent = val;
    refreshDiagCharts();
  }));
  const cmp = $('#cmp-toggle');
  if (cmp) cmp.addEventListener('change', () => { comparePrev = cmp.checked; renderStats(); });
  $('#weak-goal').addEventListener('click', () => {
    const scores = getDraftScores();
    let weakest = GOAL_COLORS[0];
    GOAL_COLORS.forEach((c) => { if ((scores[c.id] || 0) < (scores[weakest.id] || 0)) weakest = c; });
    openGoalSheet({ title: 'Поддержать сферу: ' + weakest.label, color: weakest.id, motivation: 'Самодиагностика: сейчас оценка ' + (scores[weakest.id] || 0) + ' из 10.' });
  });
  $('#save-assess').addEventListener('click', () => {
    db.assessments.push({ id: uid(), createdAt: Date.now(), scores: Object.assign({}, getDraftScores()) });
    saveDB();
    renderStats();
    toast('Замер сохранён');
  });
  $$('#view-stats [data-load-a]').forEach((b) => b.addEventListener('click', () => {
    const a = db.assessments.find((x) => x.id === b.dataset.loadA);
    if (!a) return;
    draftScores = Object.assign({}, a.scores);
    renderStats();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast('Замер загружен в редактор');
  }));
  $$('#view-stats [data-del-a]').forEach((b) => b.addEventListener('click', () => {
    const a = db.assessments.find((x) => x.id === b.dataset.delA);
    if (!a) return;
    openConfirm('Удалить замер?', 'Замер от ' + fmtDay(dk(new Date(a.createdAt))) + ' будет удалён из истории.', 'Удалить', () => {
      db.assessments = db.assessments.filter((x) => x.id !== a.id);
      saveDB();
      renderStats();
      toast('Замер удалён');
    });
  }));

  const box = $('#harmony-box'), tip = $('#harmony-tip');
  if (box && tip) {
    const list = db.assessments.slice().sort((a, b) => a.createdAt - b.createdAt);
    box.addEventListener('pointerover', (e) => {
      const t = e.target.closest('.hit-pt');
      if (!t) return;
      const a = list[+t.dataset.i];
      const svgEl = box.querySelector('svg');
      const r = svgEl.getBoundingClientRect();
      const scale = r.width / 340;
      tip.textContent = fmtDay(dk(new Date(a.createdAt))) + ' · ' + avgScores(a.scores).toFixed(1) + ' / 10';
      tip.style.left = (+t.getAttribute('cx') * scale) + 'px';
      tip.style.top = (+t.getAttribute('cy') * scale) + 'px';
      tip.classList.add('show');
    });
    box.addEventListener('pointerleave', () => tip.classList.remove('show'));
  }
}

/* ---------- Progress sub-view ---------- */
function weekActivitySvg(days) {
  const wdNames = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
  const buckets = wdNames.map((lbl) => ({ lbl, done: 0, total: 0 }));
  const start = new Date();
  start.setDate(start.getDate() - (days - 1));
  for (let d = new Date(start.getFullYear(), start.getMonth(), start.getDate()); d <= new Date(); d.setDate(d.getDate() + 1)) {
    const k = dk(d);
    const b = buckets[jsToWdIdx(d.getDay())];
    const hab = db.habits.filter((h) => isSched(h, d) && dk(new Date(h.createdAt)) <= k);
    const st = db.steps.filter((s) => s.due === k);
    b.total += hab.length + st.length;
    b.done += hab.filter((h) => isChecked(h, k)).length + st.filter((s) => s.done).length;
  }
  const maxV = Math.max(4, Math.ceil(Math.max(...buckets.map((x) => x.done)) * 1.15));
  const W = 340, H = 158, pl = 26, pr = 10, pt = 16, pb = 26;
  const pw = W - pl - pr, ph = H - pt - pb;
  const y = (v) => pt + ph * (1 - v / maxV);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Активность по дням недели">';
  [0, Math.round(maxV / 2), maxV].forEach((lv) => {
    s += '<line x1="' + pl + '" y1="' + y(lv) + '" x2="' + (W - pr) + '" y2="' + y(lv) + '" stroke="var(--line)" stroke-width="1"/>' +
      '<text x="' + (pl - 7) + '" y="' + (y(lv) + 3.5) + '" text-anchor="end" font-size="10" fill="#A89F91">' + lv + '</text>';
  });
  const slot = pw / 7, bw = 20;
  buckets.forEach((b, i) => {
    const bx = pl + slot * i + (slot - bw) / 2;
    const by = y(b.done), bh = Math.max(2, pt + ph - by);
    const p = 'M' + bx.toFixed(1) + ',' + (pt + ph).toFixed(1) +
      ' L' + bx.toFixed(1) + ',' + (by + 4).toFixed(1) +
      ' Q' + bx.toFixed(1) + ',' + by.toFixed(1) + ' ' + (bx + 4).toFixed(1) + ',' + by.toFixed(1) +
      ' L' + (bx + bw - 4).toFixed(1) + ',' + by.toFixed(1) +
      ' Q' + (bx + bw).toFixed(1) + ',' + by.toFixed(1) + ' ' + (bx + bw).toFixed(1) + ',' + (by + 4).toFixed(1) +
      ' L' + (bx + bw).toFixed(1) + ',' + (pt + ph).toFixed(1) + ' Z';
    const cx = pl + slot * (i + 0.5);
    s += '<path d="' + p + '" fill="' + (b.done ? '#E08E6D' : 'var(--soft)') + '" class="hit-bar" data-i="' + i + '"><title>' + b.lbl + ': ' + b.done + ' из ' + b.total + '</title></path>' +
      '<text x="' + cx.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7A7267">' + b.lbl + '</text>';
  });
  return { svg: s + '</svg>', buckets };
}

function moodChartSvg() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = dk(d);
    days.push({ k, lbl: WD_SHORT[jsToWdIdx(d.getDay())], m: db.moods[k] || null });
  }
  const W = 340, H = 150, pl = 24, pr = 10, pt = 14, pb = 26;
  const pw = W - pl - pr, ph = H - pt - pb, slot = pw / 7;
  const y = (v) => pt + ph * (1 - (v - 1) / 4);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Настроение и энергия за неделю">';
  [1, 3, 5].forEach((lv) => {
    s += '<line x1="' + pl + '" y1="' + y(lv) + '" x2="' + (W - pr) + '" y2="' + y(lv) + '" stroke="var(--line)" stroke-width="1"/>' +
      '<text x="' + (pl - 6) + '" y="' + (y(lv) + 3.5) + '" text-anchor="end" font-size="10" fill="#A89F91">' + lv + '</text>';
  });
  days.forEach((d, i) => {
    const cx = pl + slot * (i + 0.5);
    s += '<text x="' + cx.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7A7267">' + d.lbl + '</text>';
    if (d.m) {
      const mw = 10, gx = cx - mw - 1;
      s += '<rect x="' + gx.toFixed(1) + '" y="' + y(d.m.mood).toFixed(1) + '" width="' + mw + '" height="' + (pt + ph - y(d.m.mood)).toFixed(1) + '" rx="3" fill="' + COL_CURRENT + '" class="hit-mood" data-i="' + i + '"><title>Настроение: ' + d.m.mood + '/5</title></rect>' +
        '<rect x="' + (cx + 1).toFixed(1) + '" y="' + y(d.m.energy).toFixed(1) + '" width="' + mw + '" height="' + (pt + ph - y(d.m.energy)).toFixed(1) + '" rx="3" fill="var(--green)" class="hit-mood" data-i="' + i + '"><title>Энергия: ' + d.m.energy + '/5</title></rect>';
    } else {
      s += '<rect x="' + (cx - 11).toFixed(1) + '" y="' + (pt + ph - 4) + '" width="22" height="4" rx="2" fill="var(--soft)"/>';
    }
  });
  return s + '</svg>';
}

function progHtml() {
  const days = progDays;
  const start = new Date();
  start.setDate(start.getDate() - (days - 1));
  const startK = dk(start), tK = todayK();

  let marks = 0, dueTotal = 0, dueDone = 0;
  Object.keys(db.checks).forEach((k) => { if (k >= startK && k <= tK) marks += Object.keys(db.checks[k]).length; });
  db.steps.forEach((s) => {
    if (s.due && s.due >= startK && s.due <= tK) { dueTotal++; if (s.done) dueDone++; }
    else if (s.done && s.doneAt && dk(new Date(s.doneAt)) >= startK && dk(new Date(s.doneAt)) <= tK) { dueTotal++; dueDone++; }
  });
  const totalItems = marks + dueTotal;
  const donePct = totalItems ? Math.round((marks + dueDone) / totalItems * 100) : 0;
  const curStreak = db.habits.length ? Math.max(0, ...db.habits.map(habitStreak)) : 0;
  const doneStepsTotal = db.steps.filter((s) => s.done).length;

  let html = '<div class="segmented" style="margin-top:0">' +
    '<button data-pdays="7" class="' + (days === 7 ? 'active' : '') + '">7 дней</button>' +
    '<button data-pdays="30" class="' + (days === 30 ? 'active' : '') + '">30 дней</button></div>';

  html += '<div class="stat-row">' +
    '<div class="stat-cell"><div class="stat-num">' + donePct + '%</div><div class="stat-lbl">пунктов выполнено</div></div>' +
    '<div class="stat-cell"><div class="stat-num">' + curStreak + '</div><div class="stat-lbl">текущий стрик (дней)</div></div>' +
    '<div class="stat-cell"><div class="stat-num">' + marks + '</div><div class="stat-lbl">отметок привычек</div></div></div>';

  const tm = db.moods[tK] || { mood: 3, energy: 3 };
  html += '<div class="sec-title"><span>Состояние сегодня</span></div>' +
    '<div class="card">' +
    '<div class="wk-lbl">Настроение' + (db.moods[tK] ? ' · отмечено' : '') + '</div>' +
    '<div class="mood-opts">' + [1, 2, 3, 4, 5].map((n) =>
      '<button class="mood-opt' + (db.moods[tK] && db.moods[tK].mood === n ? ' on' : '') + '" data-mood="' + n + '">' + I['face' + n] + '<span>' + MOOD_LABELS[n] + '</span></button>').join('') + '</div>' +
    '<div class="wk-lbl">Энергия</div>' +
    '<div class="energy-opts">' + [1, 2, 3, 4, 5].map((n) =>
      '<button class="eng-opt' + (db.moods[tK] && db.moods[tK].energy === n ? ' on' : '') + '" data-energy="' + n + '">' + n + '</button>').join('') + '</div>' +
    '<div class="hint" style="font-size:11.5px;color:var(--text-3);margin-top:6px">1 — очень низкая, 5 — высокая. Нажмите на оценку настроения, чтобы сохранить чек-ин.</div>' +
    '</div>';

  if (Object.keys(db.moods).length) {
    html += '<div class="card"><div class="hm-head"><div class="hm-month">Настроение и энергия · 7 дней</div></div>' +
      '<div class="chart-box" id="mood-box">' + moodChartSvg() + '<div class="chart-tip" id="mood-tip"></div></div>' +
      '<div class="chart-legend"><span class="lg"><i style="background:' + COL_CURRENT + '"></i>Настроение</span>' +
      '<span class="lg"><i style="background:var(--green)"></i>Энергия</span></div></div>';
  }

  const wk = weekActivitySvg(days);
  html += '<div class="card"><div class="hm-head"><div class="hm-month">Активность по дням недели</div></div>' +
    '<div class="chart-box" id="week-box">' + wk.svg + '<div class="chart-tip" id="week-tip"></div></div></div>';

  html += '<div class="sec-title"><span>Прогресс по сферам жизни</span></div><div class="card">';
  GOAL_COLORS.forEach((c) => {
    const gs = db.goals.filter((g) => g.color === c.id);
    const avg = gs.length ? Math.round(gs.reduce((sum, g) => sum + goalProgress(g), 0) / gs.length) : null;
    html += '<div class="sphere-prog-row">' +
      '<div class="spr-top"><span class="dot" style="background:' + c.v + '"></span>' +
      '<span class="grow">' + esc(c.label) + '</span>' +
      '<span>' + (avg !== null ? avg + '% · ' + gs.length + ' ' + plural(gs.length, ['цель', 'цели', 'целей']) : 'нет целей') + '</span></div>' +
      '<div class="pbar"><i style="width:' + (avg || 0) + '%;background:' + c.v + '"></i></div></div>';
  });
  html += '</div>';

  html += '<div class="sec-title"><span>Прогресс по целям</span></div>';
  if (db.goals.length) {
    html += '<div class="card">';
    db.goals.forEach((g) => {
      const p = goalProgress(g);
      html += '<div class="sphere-prog-row"><div class="spr-top"><span class="dot" style="background:' + colorOf(g) + '"></span>' +
        '<span class="grow">' + esc(g.title) + '</span><span>' + p + '%</span></div>' +
        '<div class="pbar"><i style="width:' + p + '%;background:' + colorOf(g) + '"></i></div></div>';
    });
    html += '</div>';
  } else {
    html += '<div class="info-card" style="margin:0 2px 12px">Создайте цели, чтобы видеть прогресс по каждой сфере.</div>';
  }

  const best = db.habits.length ? Math.max(0, ...db.habits.map(habitStreak)) : 0;
  html += '<div class="sec-title"><span>Привычки</span></div>';
  if (db.habits.length) {
    html += '<div class="stat-row"><div class="stat-cell"><div class="stat-num">' + best + '</div><div class="stat-lbl">лучшая серия</div></div>' +
      '<div class="stat-cell"><div class="stat-num">' + doneStepsTotal + '</div><div class="stat-lbl">задач выполнено всего</div></div></div>';
    html += db.habits.slice().sort((a, b) => habitStreak(b) - habitStreak(a)).map((h) => {
      const g = getGoal(h.goalId);
      const p = habitPct(h, 30);
      let dots = '';
      const d = new Date();
      d.setDate(d.getDate() - 6);
      for (let i = 0; i < 7; i++) {
        const k = dk(d);
        let cls = '';
        if (isChecked(h, k)) cls = 'on';
        else if (isSched(h, d) && k <= tK) cls = 'miss';
        dots += '<i class="' + cls + '"></i>';
        d.setDate(d.getDate() + 1);
      }
      return '<div class="row"><div class="grow"><div class="row-title">' + esc(h.title) + '</div>' +
        '<div class="row-sub">' + (g ? '<span class="dot" style="background:' + colorOf(g) + '"></span>' + esc(g.title) : '') +
        (p !== null ? '<span>' + p + '% за 30 дней</span>' : '') + '</div></div>' +
        '<div class="wdots">' + dots + '</div>' +
        '<div class="row-act"><span class="streak">' + I.flame + habitStreak(h) + '</span></div></div>';
    }).join('');
  } else {
    html += '<div class="info-card" style="margin:0 2px 12px">Добавьте привычки, чтобы видеть серии и проценты.</div>';
  }

  html += '<div class="sec-title"><span>Календарь активности</span></div>' + heatmapHtml();

  html += '<div class="sec-title"><span>Дневник</span><button class="btn-mini" id="add-note">' + I.plus + 'Запись</button></div>';
  if (db.notes.length) {
    html += db.notes.slice().sort((a, b) => b.createdAt - a.createdAt).map((n) =>
      '<button class="note" data-note="' + n.id + '"><div class="note-date">' + fmtDT(n.createdAt) + '</div>' +
      '<div class="note-text">' + esc(n.text) + '</div></button>').join('');
  } else {
    html += '<div class="info-card" style="margin:0 2px 12px">Здесь появятся ваши записи-рефлексии. Это просто текст — без ИИ и анализа.</div>';
  }
  return html;
}

function bindProg() {
  $$('#view-stats [data-pdays]').forEach((b) => b.addEventListener('click', () => { progDays = +b.dataset.pdays; renderStats(); }));

  const saveMood = (patch) => {
    const tK = todayK();
    db.moods[tK] = Object.assign({ mood: 3, energy: 3 }, db.moods[tK] || {}, patch, { ts: Date.now() });
    saveDB();
    renderStats();
    toast('Состояние сохранено');
  };
  $$('#view-stats [data-mood]').forEach((b) => b.addEventListener('click', () => saveMood({ mood: +b.dataset.mood })));
  $$('#view-stats [data-energy]').forEach((b) => b.addEventListener('click', () => {
    const cur = db.moods[todayK()] ? db.moods[todayK()].energy : 0;
    if (cur === +b.dataset.energy) return;
    const tK = todayK();
    db.moods[tK] = Object.assign({ mood: 3 }, db.moods[tK] || {}, { energy: +b.dataset.energy, ts: Date.now() });
    saveDB();
    renderStats();
    toast('Энергия сохранена');
  }));

  const bindTip = (boxId, tipId, selector, items, fmt) => {
    const box = $(boxId), tip = $(tipId);
    if (!box || !tip) return;
    const svgEl = box.querySelector('svg');
    const vb = svgEl.viewBox.baseVal;
    box.addEventListener('pointerover', (e) => {
      const t = e.target.closest(selector);
      if (!t) return;
      const it = items[+t.dataset.i];
      const r = svgEl.getBoundingClientRect();
      const scale = r.width / vb.width;
      const bx = parseFloat(t.getAttribute('x')) || 0;
      const bw = parseFloat(t.getAttribute('width')) || 20;
      const by = parseFloat(t.getAttribute('y')) || 0;
      tip.textContent = fmt(it);
      tip.style.left = ((bx + bw / 2) * scale) + 'px';
      tip.style.top = (by * scale) + 'px';
      tip.classList.add('show');
    });
    box.addEventListener('pointerleave', () => tip.classList.remove('show'));
  };
  const wdFull = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const wk = weekActivitySvg(progDays);
  bindTip('#week-box', '#week-tip', '.hit-bar', wk.buckets, (b) => wdFull[['пн','вт','ср','чт','пт','сб','вс'].indexOf(b.lbl)] + ' · ' + b.done + ' из ' + b.total + ' выполнено');
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    days.push({ lbl: WD_SHORT[jsToWdIdx(d.getDay())], m: db.moods[dk(d)] });
  }
  bindTip('#mood-box', '#mood-tip', '.hit-mood', days, (it) => it.m ? 'Настроение ' + it.m.mood + '/5 · Энергия ' + it.m.energy + '/5' : '');

  $('#add-note').addEventListener('click', () => openNoteSheet());
  $$('#view-stats [data-note]').forEach((b) => b.addEventListener('click', () => openNoteSheet(db.notes.find((n) => n.id === b.dataset.note))));
  bindHeatmap();
}

function heatmapHtml() {
  const first = new Date(hmY, hmM, 1);
  const daysInMonth = new Date(hmY, hmM + 1, 0).getDate();
  const offset = jsToWdIdx(first.getDay());
  const t = todayK();

  let cells = WD_SHORT.map((w) => '<div class="hm-wd">' + w + '</div>').join('');
  for (let i = 0; i < offset; i++) cells += '<div></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const key = dk(new Date(hmY, hmM, d));
    const date = new Date(hmY, hmM, d);
    const hab = db.habits.filter((h) => isSched(h, date) && dk(new Date(h.createdAt)) <= key);
    const stepsDue = db.steps.filter((s) => s.due === key);
    const total = hab.length + stepsDue.length;
    const done = hab.filter((h) => isChecked(h, key)).length + stepsDue.filter((s) => s.done).length;
    let cls = '';
    if (total) {
      const ratio = done / total;
      cls = ratio >= 1 ? 'p3' : ratio >= 0.5 ? 'p2' : 'p1';
    }
    if (key > t) cls += ' out';
    if (key === t) cls += ' today';
    cells += '<div class="hm-c ' + cls + '" title="' + key + '"></div>';
  }

  return '<div class="card">' +
    '<div class="hm-head"><div class="hm-month">' + MONTHS_N[hmM] + ' ' + hmY + '</div>' +
    '<div class="hm-nav"><button class="icon-btn" id="hm-prev">' + I.chevL + '</button>' +
    '<button class="icon-btn" id="hm-next">' + I.chevR + '</button></div></div>' +
    '<div class="hm-grid">' + cells + '</div>' +
    '<div class="hm-legend"><span>меньше</span><i style="background:var(--soft)"></i><i style="background:#FBECE6"></i><i style="background:#F4C8B6"></i><i style="background:var(--accent)"></i><span>больше</span></div>' +
    '</div>';
}

function bindHeatmap() {
  const p = $('#hm-prev'), n = $('#hm-next');
  if (p) p.addEventListener('click', () => { hmM--; if (hmM < 0) { hmM = 11; hmY--; } renderStats(); });
  if (n) n.addEventListener('click', () => {
    const lim = new Date(hmY, hmM + 1, 1);
    if (lim > new Date()) return;
    hmM++; if (hmM > 11) { hmM = 0; hmY++; }
    renderStats();
  });
}

/* ================= SETTINGS view ================= */
function renderSettings() {
  const v = $('#view-settings');
  v.innerHTML =
    '<div class="page-top"><div class="h1">Настройки</div><div class="h-sub">Данные и приложение</div></div>' +
    '<div style="height:16px"></div>' +
    '<div class="card app-card"><img src="./icon-192.png" alt="иконка" onerror="this.style.display=\'none\'">' +
    '<div><b>Шаг за шагом</b><span>Цели и привычки · версия ' + VERSION + '</span></div></div>' +
    '<div class="sec-title"><span>Данные</span></div>' +
    '<button class="set-row" id="st-export">' + I.download + '<div class="grow"><b>Экспорт данных (.json)</b><span>Сохранить резервную копию в файл</span></div></button>' +
    '<button class="set-row" id="st-import">' + I.upload + '<div class="grow"><b>Импорт данных (.json)</b><span>Восстановить данные из файла</span></div></button>' +
    '<input type="file" id="st-file" accept=".json,application/json" hidden>' +
    '<div class="sec-title"><span>Опасная зона</span></div>' +
    '<button class="set-row danger" id="st-clear">' + I.trash + '<div class="grow"><b>Очистить все данные</b><span>Удалить цели, привычки, задачи и дневник</span></div></button>' +
    '<div class="sec-title"><span>Установка на Android</span></div>' +
    '<div class="card info-card"><b>Как установить приложение</b>' +
    '<ol><li>Откройте сайт приложения в Chrome</li>' +
    '<li>Нажмите меню (три точки) в правом верхнем углу</li>' +
    '<li>Выберите «Установить приложение» (или «Добавить на главный экран»)</li>' +
    '<li>Подтвердите — иконка появится на рабочем столе</li></ol>' +
    'Приложение работает полностью офлайн, данные хранятся только на вашем телефоне.</div>' +
    '<div class="foot">Офлайн-трекер целей и привычек<br>Данные не покидают это устройство</div>';

  $('#st-export').addEventListener('click', exportJSON);
  $('#st-import').addEventListener('click', () => $('#st-file').click());
  $('#st-file').addEventListener('change', importJSON);
  $('#st-clear').addEventListener('click', () => {
    openConfirm('Очистить всё?', 'Будут удалены все цели, привычки, задачи, отметки и записи дневника на этом устройстве. Сначала сделайте экспорт, если данные нужны.', 'Удалить всё', () => {
      db = { goals: [], habits: [], steps: [], checks: {}, notes: [], assessments: [], moods: {}, reviews: {} };
      draftScores = null;
      saveDB();
      renderAll();
      toast('Данные удалены');
    });
  });
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'shag-za-shagom-backup-' + todayK() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  toast('Файл сохранён');
}

function importJSON(e) {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const d = JSON.parse(reader.result);
      if (!d || !Array.isArray(d.goals) || !Array.isArray(d.habits) || !Array.isArray(d.steps)) throw new Error('bad');
      openConfirm('Импортировать данные?', 'Текущие данные на этом устройстве будут заменены данными из файла (' + d.goals.length + ' ' + plural(d.goals.length, ['цель', 'цели', 'целей']) + ').', 'Заменить', () => {
        db = {
          goals: d.goals, habits: d.habits, steps: d.steps,
          checks: d.checks && typeof d.checks === 'object' ? d.checks : {},
          notes: Array.isArray(d.notes) ? d.notes : [],
          assessments: Array.isArray(d.assessments) ? d.assessments : [],
          moods: d.moods && typeof d.moods === 'object' ? d.moods : {},
          reviews: d.reviews && typeof d.reviews === 'object' && !Array.isArray(d.reviews) ? d.reviews : {}
        };
        draftScores = null;
        saveDB();
        renderAll();
        toast('Данные импортированы');
      });
    } catch (err) {
      toast('Файл не похож на резервную копию');
    }
  };
  reader.readAsText(file);
}

/* ================= forms ================= */
function openGoalSheet(goal) {
  const isEdit = !!(goal && goal.id);
  let colorSel = goal ? goal.color : 'health';
  if (LEGACY_GOAL_COLORS[colorSel]) {
    const mapped = Object.keys(LEGACY_GOAL_COLORS);
    const idx = mapped.indexOf(colorSel);
    colorSel = ['career', 'rest', 'growth', 'health', 'growth', 'family', 'health', 'home'][idx];
  }
  openSheet(
    sheetHead(isEdit ? 'Изменить цель' : 'Новая цель') +
    '<div class="field"><label>Название цели</label>' +
    '<input id="f-title" maxlength="120" placeholder="Например: Я здоровая и энергичная" value="' + esc(goal ? goal.title : '') + '"></div>' +
    '<div class="field"><label>Дедлайн <span class="count">необязательно</span></label>' +
    '<input id="f-deadline" type="date" value="' + esc(goal && goal.deadline ? goal.deadline : '') + '"></div>' +
    '<div class="field"><label>Мотивация <span class="count"><span id="f-count">0</span>/1500</span></label>' +
    '<textarea id="f-motivation" class="motivation-input" rows="5" maxlength="1500" placeholder="Зачем вам эта цель? Что изменится, когда вы её достигнете?">' + esc(goal ? goal.motivation || '' : '') + '</textarea></div>' +
    '<div class="field"><label>Сфера жизни (колесо баланса)</label><div class="cat-grid" id="f-colors">' +
    GOAL_COLORS.map((c) => '<button class="cat-chip' + (colorSel === c.id ? ' on' : '') + '" data-c="' + c.id + '" style="--cc:' + c.v + '"><i style="background:' + c.v + '"></i><span>' + esc(c.label) + '</span></button>').join('') +
    '</div></div>' +
    '<button class="btn btn-primary" id="f-save">' + (isEdit ? 'Сохранить' : 'Создать') + '</button>'
  );

  const ta = $('#f-motivation');
  const updCount = () => {
    $('#f-count').textContent = ta.value.length;
    if (ta.scrollHeight) ta.style.height = Math.min(Math.max(ta.scrollHeight + 2, 116), 280) + 'px';
  };
  ta.addEventListener('input', updCount);
  updCount();

  $$('#f-colors .cat-chip').forEach((b) => b.addEventListener('click', () => {
    colorSel = b.dataset.c;
    $$('#f-colors .cat-chip').forEach((x) => x.classList.toggle('on', x === b));
  }));

  $('#f-save').addEventListener('click', () => {
    const title = $('#f-title').value.trim();
    if (!title) { toast('Введите название цели'); return; }
    const deadline = $('#f-deadline').value || null;
    const motivation = ta.value.trim();
    if (isEdit) {
      goal.title = title;
      goal.deadline = deadline;
      goal.motivation = motivation;
      goal.color = colorSel;
    } else {
      db.goals.push({ id: uid(), title, motivation, color: colorSel, deadline, createdAt: Date.now() });
    }
    saveDB();
    closeSheet();
    renderAll();
    toast(isEdit ? 'Цель обновлена' : 'Цель создана');
  });
}

const HABIT_SUGGESTIONS = ['Пить воду', 'Делать зарядку', 'Читать 15 минут', 'Прогулка 20 минут', 'Лёгкая растяжка', 'Ранний подъём', 'Дневник благодарности', 'Без телефона перед сном'];

function openHabitSheet(habit, presetGoalId) {
  const isEdit = !!habit;
  if (!db.goals.length) {
    openSheet(sheetHead('Новая привычка') +
      '<div class="info-card" style="margin-bottom:16px">Привычки привязываются к целям. Сначала создайте хотя бы одну цель.</div>' +
      '<button class="btn btn-primary" id="fh-goto-goal">Создать цель</button>');
    $('#fh-goto-goal').addEventListener('click', () => openGoalSheet());
    return;
  }
  let mode = !isEdit || isDaily(habit) ? 'daily' : (isMonthly(habit) ? 'monthly' : 'bydays');
  let days = isEdit && Array.isArray(habit.schedule) ? habit.schedule.slice() : [1, 2, 3, 4, 5];
  let mDays = isEdit && isMonthly(habit) ? habit.monthDays.slice() : [new Date().getDate()];
  openSheet(
    sheetHead(isEdit ? 'Изменить привычку' : 'Новая привычка') +
    '<div class="field"><label>Как называется привычка?</label>' +
    '<input id="f-title" maxlength="80" placeholder="Название привычки" value="' + esc(habit ? habit.title : '') + '"></div>' +
    '<div class="field"><label>Из рекомендаций</label><div class="chips">' +
    HABIT_SUGGESTIONS.map((s) => '<button class="sug" data-sug="' + esc(s) + '">' + esc(s) + '</button>').join('') +
    '</div></div>' +
    '<div class="field"><label>Цель</label>' + goalSelectHtml(habit ? habit.goalId : (presetGoalId || '')) + '</div>' +
    '<div class="field"><label>Повторение</label><div class="segmented tight" style="margin:0 0 10px">' +
    '<button id="f-daily" class="' + (mode === 'daily' ? 'active' : '') + '">Ежедневно</button>' +
    '<button id="f-bydays" class="' + (mode === 'bydays' ? 'active' : '') + '">По дням</button>' +
    '<button id="f-monthly" class="' + (mode === 'monthly' ? 'active' : '') + '">Раз в месяц</button></div>' +
    '<div class="wdays" id="f-wdays" style="display:' + (mode === 'bydays' ? 'flex' : 'none') + '">' +
    WD_SHORT.map((w, i) => {
      const js = (i + 1) % 7;
      return '<button class="wday ' + (mode === 'bydays' && days.includes(js) ? 'on' : '') + '" data-js="' + js + '">' + w + '</button>';
    }).join('') +
    '</div>' +
    '<div id="f-monthly-wrap" style="display:' + (mode === 'monthly' ? 'block' : 'none') + '">' +
    '<div class="mdays">' +
    Array.from({ length: 31 }, (_, i) => i + 1).map((n) =>
      '<button class="mday' + (mDays.includes(n) ? ' on' : '') + '" data-md="' + n + '">' + n + '</button>').join('') +
    '</div><div class="hint">Можно выбрать одно или несколько чисел. Если в месяце нет такого дня (например, 31-е в феврале), привычка появится в последний день месяца.</div></div></div>' +
    '<button class="btn btn-primary" id="f-save">Сохранить</button>'
  );

  const titleInput = $('#f-title');
  $$('#sheet-wrap [data-sug]').forEach((b) => b.addEventListener('click', () => { titleInput.value = b.dataset.sug; }));

  const setMode = (m) => {
    mode = m;
    $('#f-daily').classList.toggle('active', m === 'daily');
    $('#f-bydays').classList.toggle('active', m === 'bydays');
    $('#f-monthly').classList.toggle('active', m === 'monthly');
    $('#f-wdays').style.display = m === 'bydays' ? 'flex' : 'none';
    $('#f-monthly-wrap').style.display = m === 'monthly' ? 'block' : 'none';
  };
  $('#f-daily').addEventListener('click', () => setMode('daily'));
  $('#f-bydays').addEventListener('click', () => setMode('bydays'));
  $('#f-monthly').addEventListener('click', () => setMode('monthly'));
  $$('#f-wdays .wday').forEach((b) => b.addEventListener('click', () => {
    const js = +b.dataset.js;
    if (days.includes(js)) days = days.filter((x) => x !== js);
    else days.push(js);
    b.classList.toggle('on');
  }));
  $$('#f-monthly-wrap .mday').forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.md;
    if (mDays.includes(n)) mDays = mDays.filter((x) => x !== n);
    else mDays.push(n);
    b.classList.toggle('on');
  }));

  $('#f-save').addEventListener('click', () => {
    const title = titleInput.value.trim();
    if (!title) { toast('Введите название привычки'); return; }
    const goalId = $('#f-goal') ? $('#f-goal').value : '';
    if (!goalId) { toast('Выберите цель'); return; }
    if (mode === 'bydays' && !days.length) { toast('Выберите хотя бы один день'); return; }
    if (mode === 'monthly' && !mDays.length) { toast('Выберите хотя бы одно число'); return; }
    const schedule = mode === 'bydays' ? days.slice() : null;
    const monthDays = mode === 'monthly' ? mDays.slice().sort((a, b) => a - b) : null;
    if (isEdit) {
      habit.title = title;
      habit.goalId = goalId;
      habit.schedule = schedule;
      habit.monthDays = monthDays;
    } else {
      db.habits.push({ id: uid(), title, goalId, schedule, monthDays, createdAt: Date.now() });
    }
    saveDB();
    closeSheet();
    renderAll();
    toast(isEdit ? 'Привычка обновлена' : 'Привычка создана');
  });
}

function openStepSheet(step, presetGoalId) {
  const isEdit = !!step;
  if (!db.goals.length) {
    openSheet(sheetHead('Новая задача') +
      '<div class="info-card" style="margin-bottom:16px">Задачи привязываются к целям. Сначала создайте хотя бы одну цель.</div>' +
      '<button class="btn btn-primary" id="fs-goto-goal">Создать цель</button>');
    $('#fs-goto-goal').addEventListener('click', () => openGoalSheet());
    return;
  }
  openSheet(
    sheetHead(isEdit ? 'Изменить задачу' : 'Новая задача') +
    '<div class="field"><label>Что нужно сделать?</label>' +
    '<input id="f-title" maxlength="120" placeholder="Название задачи" value="' + esc(step ? step.title : '') + '"></div>' +
    '<div class="field"><label>Цель</label>' + goalSelectHtml(step ? step.goalId : (presetGoalId || '')) + '</div>' +
    '<div class="field"><label>Дата <span class="count">необязательно</span></label>' +
    '<input id="f-due" type="date" value="' + esc(step && step.due ? step.due : '') + '">' +
    '<div class="hint">Если не указать — задача появится в списке «на сегодня»</div></div>' +
    '<button class="btn btn-primary" id="f-save">Сохранить</button>'
  );

  $('#f-save').addEventListener('click', () => {
    const title = $('#f-title').value.trim();
    if (!title) { toast('Введите название задачи'); return; }
    const goalId = $('#f-goal') ? $('#f-goal').value : '';
    if (!goalId) { toast('Выберите цель'); return; }
    const due = $('#f-due').value || null;
    if (isEdit) {
      step.title = title;
      step.goalId = goalId;
      step.due = due;
    } else {
      db.steps.push({ id: uid(), title, goalId, due, done: false, doneAt: null, createdAt: Date.now() });
    }
    saveDB();
    closeSheet();
    renderAll();
    toast(isEdit ? 'Задача обновлена' : 'Задача создана');
  });
}

function openTaskDetail(stepId) {
  const s = db.steps.find((x) => x.id === stepId);
  if (!s) return;
  const g = getGoal(s.goalId);
  const overdue = !s.done && s.due && s.due < todayK();
  openSheet(
    sheetHead('Задача') +
    '<h2 style="font-size:19px;margin:4px 0 12px;overflow-wrap:anywhere">' + esc(s.title) + '</h2>' +
    '<div class="row-sub" style="margin-bottom:16px">' +
    (g ? '<span class="dot" style="background:' + colorOf(g) + '"></span><span>' + esc(g.title) + '</span>' : '<span>Без цели</span>') +
    (s.due ? '<span class="chip">' + fmtDay(s.due) + '</span>' : '') +
    (overdue ? '<span class="chip red">Просрочено</span>' : '') +
    (s.done ? '<span class="chip green">Выполнено</span>' : '') +
    '</div>' +
    (s.done
      ? '<button class="btn btn-ghost" id="td-undo">Вернуть в задачи</button>'
      : '<button class="btn btn-primary" id="td-done">' + I.check + 'Отметить выполненной</button>') +
    (overdue ? '<button class="btn btn-ghost" id="td-today">Перенести на сегодня</button>' : '') +
    '<button class="btn btn-ghost" id="td-edit">' + I.pencil + 'Изменить</button>' +
    '<button class="btn btn-danger" id="td-del">' + I.trash + 'Удалить задачу</button>'
  );

  const doneBtn = $('#td-done');
  if (doneBtn) doneBtn.addEventListener('click', () => { toggleStep(s.id, true); closeSheet(); renderAll(); toast('Задача выполнена'); });
  const undoBtn = $('#td-undo');
  if (undoBtn) undoBtn.addEventListener('click', () => { toggleStep(s.id, false); closeSheet(); renderAll(); });
  const todayBtn = $('#td-today');
  if (todayBtn) todayBtn.addEventListener('click', () => { s.due = todayK(); saveDB(); closeSheet(); renderAll(); toast('Перенесено на сегодня'); });
  $('#td-edit').addEventListener('click', () => openStepSheet(s));
  $('#td-del').addEventListener('click', () => {
    openConfirm('Удалить задачу?', 'Задача «' + s.title + '» будет удалена.', 'Удалить', () => {
      db.steps = db.steps.filter((x) => x.id !== s.id);
      saveDB();
      closeSheet();
      renderAll();
      toast('Задача удалена');
    });
  });
}

function openNoteSheet(note) {
  const isEdit = !!note;
  openSheet(
    sheetHead(isEdit ? 'Запись дневника' : 'Новая запись') +
    '<div class="field"><label>Рефлексия <span class="count">без ИИ, только ваш текст</span></label>' +
    '<textarea id="f-text" maxlength="2000" placeholder="Как прошёл день? Что получилось? О чём думаете?">' + esc(note ? note.text : '') + '</textarea></div>' +
    '<button class="btn btn-primary" id="f-save">Сохранить</button>' +
    (isEdit ? '<button class="btn btn-danger" id="f-del">' + I.trash + 'Удалить запись</button>' : '')
  );
  $('#f-save').addEventListener('click', () => {
    const text = $('#f-text').value.trim();
    if (!text) { toast('Запись пустая'); return; }
    if (isEdit) {
      note.text = text;
      note.editedAt = Date.now();
    } else {
      db.notes.push({ id: uid(), text, createdAt: Date.now() });
    }
    saveDB();
    closeSheet();
    renderAll();
    toast('Запись сохранена');
  });
  const del = $('#f-del');
  if (del) del.addEventListener('click', () => {
    openConfirm('Удалить запись?', 'Запись будет удалена безвозвратно.', 'Удалить', () => {
      db.notes = db.notes.filter((n) => n.id !== note.id);
      saveDB();
      closeSheet();
      renderAll();
      toast('Запись удалена');
    });
  });
}

/* ================= action sheet (FAB) ================= */
function openActionSheet() {
  let items;
  if (tab === 'goals') {
    items = [{ ic: I.target, t: 'Новая цель', fn: () => openGoalSheet() }];
  } else if (tab === 'stats') {
    items = statsView === 'diag'
      ? [{ ic: I.sparkle, t: 'Сохранить замер самодиагностики', s: 'Оцените сферы ползунками выше и нажмите кнопку', fn: () => {
          const b = $('#save-assess');
          if (b) { b.scrollIntoView({ behavior: 'smooth', block: 'center' }); b.click(); }
        } }]
      : statsView === 'review'
        ? [{ ic: I.book, t: 'Сохранить итоги периода', s: 'Сохранить рефлексию и оценку за выбранный период', fn: () => {
            const b = $('#rev-save');
            if (b) { b.scrollIntoView({ behavior: 'smooth', block: 'center' }); b.click(); }
          } }]
        : [{ ic: I.book, t: 'Запись в дневник', fn: () => openNoteSheet() }];
  } else {
    items = [
      { ic: I.clock, t: 'Новая задача', s: 'Разовый шаг к цели', fn: () => openStepSheet() },
      { ic: I.sparkle, t: 'Новая привычка', s: 'Ежедневно, по дням или раз в месяц', fn: () => openHabitSheet() },
      { ic: I.target, t: 'Новая цель', s: 'Большой результат с дедлайном', fn: () => openGoalSheet() }
    ];
  }
  openSheet(sheetHead('Добавить') + items.map((it, i) =>
    '<button class="act" data-ai="' + i + '">' + it.ic + '<div class="grow">' + it.t +
    (it.s ? '<span>' + it.s + '</span>' : '') + '</div></button>').join(''));
  $$('#sheet-wrap [data-ai]').forEach((b) => b.addEventListener('click', () => { closeSheet(); items[+b.dataset.ai].fn(); }));
}

/* ================= root render & init ================= */
const TAB_ICONS = { today: I.sun, goals: I.target, stats: I.chart, settings: I.gear };

function renderAll() {
  if (tab === 'today') renderToday();
  else if (tab === 'goals') renderGoals();
  else if (tab === 'stats') renderStats();
  else renderSettings();
}

function switchTab(t) {
  tab = t;
  $$('#tabbar .tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
  $$('.view').forEach((v) => v.classList.remove('active'));
  $('#view-' + t).classList.add('active');
  $('#fab').style.display = t === 'settings' ? 'none' : 'flex';
  renderAll();
  window.scrollTo(0, 0);
}

function init() {
  $$('#tabbar .tab').forEach((b) => {
    b.querySelector('.tab-ic').innerHTML = TAB_ICONS[b.dataset.tab];
    b.addEventListener('click', () => switchTab(b.dataset.tab));
  });
  $('#fab').innerHTML = I.plus;
  $('#fab').addEventListener('click', openActionSheet);
  $('#backdrop').addEventListener('click', closeSheet);
  switchTab('today');

  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => reg.update())
        .catch(() => { /* offline still works on first open */ });
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
