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
  alert: svg('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/>')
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
      if (d && Array.isArray(d.goals) && Array.isArray(d.habits) && Array.isArray(d.steps)) return d;
    }
  } catch (e) { /* ignore */ }
  return { goals: [], habits: [], steps: [], checks: {}, notes: [] };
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
let selK = todayK();
let hmY = new Date().getFullYear();
let hmM = new Date().getMonth();

/* ================= queries & calculations ================= */
const getGoal = (id) => db.goals.find((g) => g.id === id);
const goalHabits = (g) => db.habits.filter((h) => h.goalId === g.id);
const goalSteps = (g) => db.steps.filter((s) => s.goalId === g.id);
const isDaily = (h) => !h.schedule || h.schedule.length >= 7;
const isSched = (h, d) => isDaily(h) || h.schedule.includes(d.getDay());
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
function openSheet(html) {
  const w = $('#sheet-wrap'), b = $('#backdrop');
  w.innerHTML = '<div class="sheet">' + html + '</div>';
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
  setTimeout(() => { w.classList.add('hidden'); w.innerHTML = ''; b.classList.add('hidden'); }, 280);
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
    html += '<div class="gd-quote">' + esc(g.motivation) + '</div>';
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

/* ================= STATS view ================= */
function renderStats() {
  const v = $('#view-stats');
  const best = db.habits.length ? Math.max(0, ...db.habits.map(habitStreak)) : 0;
  const doneSteps = db.steps.filter((s) => s.done).length;
  const marks30 = (() => {
    let n = 0;
    const start = new Date();
    start.setDate(start.getDate() - 29);
    Object.keys(db.checks).forEach((k) => { if (k >= dk(start)) n += Object.keys(db.checks[k]).length; });
    return n;
  })();

  let html = '<div class="page-top"><div class="h1">Статистика</div>' +
    '<div class="h-sub">Прогресс, серии и календарь</div></div><div style="height:14px"></div>';

  html += '<div class="stat-row">' +
    '<div class="stat-cell"><div class="stat-num">' + best + '</div><div class="stat-lbl">лучшая серия</div></div>' +
    '<div class="stat-cell"><div class="stat-num">' + doneSteps + '</div><div class="stat-lbl">задач выполнено</div></div>' +
    '<div class="stat-cell"><div class="stat-num">' + marks30 + '</div><div class="stat-lbl">отметок за 30 дней</div></div>' +
    '</div><div style="height:8px"></div>';

  html += '<div class="sec-title"><span>Привычки</span></div>';
  if (db.habits.length) {
    html += db.habits.slice().sort((a, b) => habitStreak(b) - habitStreak(a)).map((h) => {
      const g = getGoal(h.goalId);
      const p = habitPct(h, 30);
      const dots = (() => {
        let out = '';
        const d = new Date();
        d.setDate(d.getDate() - 6);
        for (let i = 0; i < 7; i++) {
          const k = dk(d);
          let cls = '';
          if (isChecked(h, k)) cls = 'on';
          else if (isSched(h, d) && k <= todayK()) cls = 'miss';
          out += '<i class="' + cls + '"></i>';
          d.setDate(d.getDate() + 1);
        }
        return out;
      })();
      return '<div class="row">' +
        '<div class="grow"><div class="row-title">' + esc(h.title) + '</div>' +
        '<div class="row-sub">' +
        (g ? '<span class="dot" style="background:' + colorOf(g) + '"></span>' + esc(g.title) : '') +
        (p !== null ? '<span>' + p + '% за 30 дней</span>' : '') +
        '</div></div>' +
        '<div class="wdots">' + dots + '</div>' +
        '<div class="row-act"><span class="streak">' + I.flame + habitStreak(h) + '</span></div>' +
        '</div>';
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

  v.innerHTML = html;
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
    '<div class="card app-card"><img src="icons/icon-192.png" alt="иконка" onerror="this.style.display=\'none\'">' +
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
      db = { goals: [], habits: [], steps: [], checks: {}, notes: [] };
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
          notes: Array.isArray(d.notes) ? d.notes : []
        };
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
  const isEdit = !!goal;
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
    '<div class="field"><label>Мотивация <span class="count"><span id="f-count">0</span>/180</span></label>' +
    '<textarea id="f-motivation" maxlength="180" placeholder="Зачем вам эта цель? Что изменится, когда вы её достигнете?">' + esc(goal ? goal.motivation || '' : '') + '</textarea></div>' +
    '<div class="field"><label>Сфера жизни (колесо баланса)</label><div class="cat-grid" id="f-colors">' +
    GOAL_COLORS.map((c) => '<button class="cat-chip' + (colorSel === c.id ? ' on' : '') + '" data-c="' + c.id + '" style="--cc:' + c.v + '"><i style="background:' + c.v + '"></i><span>' + esc(c.label) + '</span></button>').join('') +
    '</div></div>' +
    '<button class="btn btn-primary" id="f-save">' + (isEdit ? 'Сохранить' : 'Создать') + '</button>'
  );

  const ta = $('#f-motivation');
  const updCount = () => { $('#f-count').textContent = ta.value.length; };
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
  let daily = isEdit ? isDaily(habit) : true;
  let days = isEdit && habit.schedule ? habit.schedule.slice() : [1, 2, 3, 4, 5];
  openSheet(
    sheetHead(isEdit ? 'Изменить привычку' : 'Новая привычка') +
    '<div class="field"><label>Как называется привычка?</label>' +
    '<input id="f-title" maxlength="80" placeholder="Название привычки" value="' + esc(habit ? habit.title : '') + '"></div>' +
    '<div class="field"><label>Из рекомендаций</label><div class="chips">' +
    HABIT_SUGGESTIONS.map((s) => '<button class="sug" data-sug="' + esc(s) + '">' + esc(s) + '</button>').join('') +
    '</div></div>' +
    '<div class="field"><label>Цель</label>' + goalSelectHtml(habit ? habit.goalId : (presetGoalId || '')) + '</div>' +
    '<div class="field"><label>Повторение</label><div class="segmented" style="margin:0 0 10px">' +
    '<button id="f-daily" class="' + (daily ? 'active' : '') + '">Ежедневно</button>' +
    '<button id="f-bydays" class="' + (!daily ? 'active' : '') + '">По дням</button></div>' +
    '<div class="wdays" id="f-wdays" style="display:' + (daily ? 'none' : 'flex') + '">' +
    WD_SHORT.map((w, i) => {
      const js = (i + 1) % 7;
      return '<button class="wday ' + (!daily && days.includes(js) ? 'on' : '') + '" data-js="' + js + '">' + w + '</button>';
    }).join('') +
    '</div></div>' +
    '<button class="btn btn-primary" id="f-save">Сохранить</button>'
  );

  const titleInput = $('#f-title');
  $$('#sheet-wrap [data-sug]').forEach((b) => b.addEventListener('click', () => { titleInput.value = b.dataset.sug; }));

  const setMode = (d) => {
    daily = d;
    $('#f-daily').classList.toggle('active', d);
    $('#f-bydays').classList.toggle('active', !d);
    $('#f-wdays').style.display = d ? 'none' : 'flex';
  };
  $('#f-daily').addEventListener('click', () => setMode(true));
  $('#f-bydays').addEventListener('click', () => setMode(false));
  $$('#f-wdays .wday').forEach((b) => b.addEventListener('click', () => {
    const js = +b.dataset.js;
    if (days.includes(js)) days = days.filter((x) => x !== js);
    else days.push(js);
    b.classList.toggle('on');
  }));

  $('#f-save').addEventListener('click', () => {
    const title = titleInput.value.trim();
    if (!title) { toast('Введите название привычки'); return; }
    const goalId = $('#f-goal') ? $('#f-goal').value : '';
    if (!goalId) { toast('Выберите цель'); return; }
    if (!daily && !days.length) { toast('Выберите хотя бы один день'); return; }
    if (isEdit) {
      habit.title = title;
      habit.goalId = goalId;
      habit.schedule = daily ? null : days.slice();
    } else {
      db.habits.push({ id: uid(), title, goalId, schedule: daily ? null : days.slice(), createdAt: Date.now() });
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
    items = [{ ic: I.book, t: 'Запись в дневник', fn: () => openNoteSheet() }];
  } else {
    items = [
      { ic: I.clock, t: 'Новая задача', s: 'Разовый шаг к цели', fn: () => openStepSheet() },
      { ic: I.sparkle, t: 'Новая привычка', s: 'Ежедневно или по дням недели', fn: () => openHabitSheet() },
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
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => { /* offline still works on first open */ });
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
