const STORAGE_KEY = 'finance-expenses-v1';
const DELETED_KEY = 'finance-tombstones-v1';
const SYNC_KEY = 'finance-settings-v1';

const CATEGORIES = [
  { id: 'food', name: 'Продукты', color: '#7fd99a' },
  { id: 'transport', name: 'Транспорт', color: '#94bcff' },
  { id: 'home', name: 'Жильё', color: '#c9aaf5' },
  { id: 'utilities', name: 'Коммунальные', color: '#8cdcec' },
  { id: 'cafe', name: 'Кафе и рестораны', color: '#ffc58a' },
  { id: 'health', name: 'Здоровье', color: '#ff9fae' },
  { id: 'fun', name: 'Развлечения', color: '#ffa3cb' },
  { id: 'clothes', name: 'Одежда', color: '#dbb694' },
  { id: 'comm', name: 'Связь и интернет', color: '#c3bcff' },
  { id: 'other', name: 'Другое', color: '#bcc3d2' },
];

const CATEGORY_ICONS = {
  food: [
    '..XXXX..',
    '.X....X.',
    'XXXXXXXX',
    'XccccccX',
    'XccccccX',
    'XccccccX',
    'XccccccX',
    'XXXXXXXX',
  ],
  transport: [
    '..XXXX..',
    '.XccccX.',
    'XXXXXXXX',
    'XwwXXwwX',
    'XccccccX',
    'XccccccX',
    '.XX..XX.',
    '........',
  ],
  home: [
    '...XX...',
    '..XXXX..',
    '.XXXXXX.',
    'XXXXXXXX',
    '.XccccX.',
    '.XcXXcX.',
    '.XcXXcX.',
    '.XXXXXX.',
  ],
  utilities: [
    '..XXXX..',
    '.XccccX.',
    'XcwccccX',
    'XccccccX',
    '.XccccX.',
    '..XXXX..',
    '..XXXX..',
    '...XX...',
  ],
  cafe: [
    '........',
    '.XXXXX..',
    '.XcccX..',
    '.XcccX.X',
    '.XcccX.X',
    '.XcccXX.',
    '.XXXXX..',
    '........',
  ],
  health: [
    '..XXXX..',
    '..XccX..',
    'XXXccXXX',
    'XccccccX',
    'XccccccX',
    'XXXccXXX',
    '..XccX..',
    '..XXXX..',
  ],
  fun: [
    '.XXXXXX.',
    'XccccccX',
    'XcXccccX',
    'XcXXcccX',
    'XcXXcccX',
    'XcXccccX',
    'XccccccX',
    '.XXXXXX.',
  ],
  clothes: [
    'XX....XX',
    'XccXXccX',
    'XccccccX',
    '.XccccX.',
    '.XccccX.',
    '.XccccX.',
    '.XccccX.',
    '.XXXXXX.',
  ],
  comm: [
    '.XXXXXX.',
    'XccccccX',
    'XcwwwwcX',
    'XcwwwwcX',
    'XcwwwwcX',
    'XccccccX',
    'XcXXXXcX',
    '.XXXXXX.',
  ],
  other: [
    'XXXXXXXX',
    'XccwwccX',
    'XccwwccX',
    'XccwwccX',
    'XccwwccX',
    'XccwwccX',
    'XccwwccX',
    'XXXXXXXX',
  ],
};

const categoryById = new Map(CATEGORIES.map((category) => [category.id, category]));

const CATEGORY_KEYWORDS = {
  food: ['продукт', 'еда', 'еду', 'магазин', 'пятёрочк', 'пятерочк', 'магнит', 'лента', 'вкусвилл', 'перекрёстк', 'перекрестк', 'азбук', 'самокат', 'доставк'],
  transport: ['транспорт', 'такси', 'метро', 'автобус', 'бензин', 'заправк', 'каршеринг', 'электричк', 'поезд', 'самолёт', 'самолет', 'билет', 'трамвай', 'троллейбус'],
  home: ['жиль', 'аренд', 'квартир', 'ипотек', 'ремонт', 'мебел', 'мебель'],
  utilities: ['коммунал', 'жкх', 'квартплат', 'электричеств', 'свет', 'отоплен', 'газ', 'вода', 'воды', 'воде', 'воду'],
  cafe: ['кафе', 'ресторан', 'кофе', 'обед', 'ужин', 'завтрак', 'пицц', 'бар', 'бары', 'шаурм', 'суши', 'бургер', 'перекус', 'столов'],
  health: ['здоров', 'аптек', 'врач', 'лекарств', 'анализ', 'клиник', 'стоматолог', 'спортзал', 'фитнес', 'больниц'],
  fun: ['развлеч', 'кино', 'игры', 'игра', 'игру', 'игр', 'концерт', 'театр', 'подписк', 'музык', 'гулянк', 'праздник', 'книг'],
  clothes: ['одежд', 'обув', 'вещ', 'куртк', 'джинс', 'кроссовк', 'платье', 'футболк'],
  comm: ['связ', 'интернет', 'мобильн', 'телефон', 'тариф', 'хостинг', 'симк'],
};

const PANEL_TITLES = {
  'form-panel': 'Новый расход',
  'stats-panel': 'Статистика',
  'list-panel': 'История',
};

const monthNameFmt = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' });
const shortMonthFmt = new Intl.DateTimeFormat('ru-RU', { month: 'short' });

const els = {
  form: document.getElementById('expense-form'),
  formTitle: document.getElementById('form-title'),
  amount: document.getElementById('amount'),
  category: document.getElementById('category'),
  date: document.getElementById('date'),
  note: document.getElementById('note'),
  submitBtn: document.getElementById('submit-btn'),
  cancelBtn: document.getElementById('cancel-btn'),
  period: document.getElementById('period'),
  search: document.getElementById('search'),
  categoryFilter: document.getElementById('category-filter'),
  list: document.getElementById('expense-list'),
  emptyList: document.getElementById('empty-list'),
  total: document.getElementById('stat-total'),
  count: document.getElementById('stat-count'),
  avg: document.getElementById('stat-avg'),
  top: document.getElementById('stat-top'),
  topSum: document.getElementById('stat-top-sum'),
  donut: document.getElementById('donut'),
  legend: document.getElementById('legend'),
  bars: document.getElementById('bars'),
  barsTitle: document.getElementById('bars-title'),
  exportCsv: document.getElementById('export-csv'),
  exportJson: document.getElementById('export-json'),
  importInput: document.getElementById('import-json'),
  quickOpen: document.getElementById('quick-open'),
  modal: document.getElementById('modal'),
  modalTitle: document.getElementById('modal-title'),
  quickHint: document.getElementById('quick-hint'),
  quickText: document.getElementById('quick-text'),
  quickPreview: document.getElementById('quick-preview'),
  quickErrors: document.getElementById('quick-errors'),
  backupSummary: document.getElementById('backup-summary'),
  quickAdd: document.getElementById('quick-add'),
  backupMerge: document.getElementById('backup-merge'),
  backupReplace: document.getElementById('backup-replace'),
  modalCancel: document.getElementById('modal-cancel'),
  taskbar: document.getElementById('taskbar'),
  syncOpen: document.getElementById('sync-open'),
  syncDot: document.getElementById('sync-dot'),
  syncPanel: document.getElementById('sync-panel'),
  syncToken: document.getElementById('sync-token'),
  syncStatus: document.getElementById('sync-status'),
  syncConnect: document.getElementById('sync-connect'),
  syncPush: document.getElementById('sync-push'),
  syncDisconnect: document.getElementById('sync-disconnect'),
};

let expenses = loadExpenses();
let deletedIds = loadDeletedIds();
let syncSettings = loadSyncSettings();
let editingId = null;
let quickState = { entries: [], errors: [] };
let pendingBackup = null;
let syncTimer = null;
let syncInFlight = false;
let syncStatus = { state: 'off', message: '' };
const filter = { period: 'all', category: 'all', search: '' };

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

function categoryIconHtml(categoryId, color) {
  const rows = CATEGORY_ICONS[categoryId];
  if (!rows) return '';
  const fill = color || (categoryById.get(categoryId) || {}).color || '#bcc3d2';
  const outline = [];
  const body = [];
  const light = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      const target = ch === 'X' ? outline : ch === 'c' ? body : ch === 'w' ? light : null;
      if (!target) {
        x += 1;
        continue;
      }
      let end = x + 1;
      while (end < row.length && row[end] === ch) end += 1;
      target.push(`M${x} ${y}h${end - x}v1h-${end - x}z`);
      x = end;
    }
  });
  let paths = '';
  if (outline.length) paths += `<path class="ic-line" d="${outline.join('')}"/>`;
  if (body.length) paths += `<path fill="${fill}" d="${body.join('')}"/>`;
  if (light.length) paths += `<path class="ic-light" d="${light.join('')}"/>`;
  return `<svg class="cat-icon" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function formatMoney(value) {
  const hasCents = Math.abs(value - Math.round(value)) > 0.004;
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(value);
}

function formatMonth(ym) {
  const [year, month] = ym.split('-').map(Number);
  const raw = monthNameFmt.format(new Date(year, month - 1, 1));
  return raw.charAt(0).toUpperCase() + raw.slice(1).replace(/\s*г\.$/, '');
}

function shortMonth(ym) {
  const [year, month] = ym.split('-').map(Number);
  const name = shortMonthFmt.format(new Date(year, month - 1, 1)).replace('.', '');
  return `${name} ${String(year).slice(-2)}`;
}

function formatDate(iso) {
  const date = new Date(`${iso}T00:00:00`);
  const options = { day: 'numeric', month: 'short' };
  if (date.getFullYear() !== new Date().getFullYear()) options.year = 'numeric';
  return new Intl.DateTimeFormat('ru-RU', options)
    .format(date)
    .replace(/\./g, '')
    .replace(/\s*г$/, '');
}

function normalizeExpense(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const amount = Math.round(Number(raw.amount) * 100) / 100;
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const date = typeof raw.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.date)
    ? raw.date
    : todayISO();
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
    amount,
    category: categoryById.has(raw.category) ? raw.category : 'other',
    date,
    note: typeof raw.note === 'string' ? raw.note.slice(0, 100) : '',
    createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now(),
    updatedAt: Number.isFinite(raw.updatedAt)
      ? raw.updatedAt
      : (Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now()),
  };
}

function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeExpense).filter(Boolean);
  } catch {
    return [];
  }
}

function saveExpenses() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    alert('Не удалось сохранить данные: хранилище браузера недоступно.');
  }
}

function loadDeletedIds() {
  try {
    const parsed = JSON.parse(localStorage.getItem(DELETED_KEY) || '{}');
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const result = {};
      for (const [id, ts] of Object.entries(parsed)) {
        if (typeof ts === 'number' && Number.isFinite(ts)) result[id] = ts;
      }
      return result;
    }
  } catch {
    return {};
  }
  return {};
}

function saveDeletedIds() {
  try {
    localStorage.setItem(DELETED_KEY, JSON.stringify(deletedIds));
  } catch {
    alert('Не удалось сохранить данные: хранилище браузера недоступно.');
  }
}

function loadSyncSettings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SYNC_KEY) || '{}');
    if (parsed && typeof parsed === 'object') {
      return {
        token: typeof parsed.token === 'string' ? parsed.token : '',
        gistId: typeof parsed.gistId === 'string' ? parsed.gistId : '',
        lastSync: Number.isFinite(parsed.lastSync) ? parsed.lastSync : 0,
      };
    }
  } catch {
    return { token: '', gistId: '', lastSync: 0 };
  }
  return { token: '', gistId: '', lastSync: 0 };
}

function saveSyncSettings() {
  try {
    localStorage.setItem(SYNC_KEY, JSON.stringify(syncSettings));
  } catch {
    alert('Не удалось сохранить настройки: хранилище браузера недоступно.');
  }
}

function fillCategorySelect(select, includeAll) {
  const options = CATEGORIES.map(
    (category) => `<option value="${category.id}">${escapeHtml(category.name)}</option>`,
  ).join('');
  select.innerHTML = (includeAll ? '<option value="all">Все категории</option>' : '') + options;
}

function listPeriods() {
  const periods = new Set(expenses.map((expense) => expense.date.slice(0, 7)));
  periods.add(todayISO().slice(0, 7));
  return [...periods].sort().reverse();
}

function expensesInPeriod() {
  if (filter.period === 'all') return expenses;
  return expenses.filter((expense) => expense.date.startsWith(filter.period));
}

function renderPeriods() {
  const periods = listPeriods();
  const options = [
    { value: 'all', label: 'Всё время' },
    ...periods.map((period) => ({ value: period, label: formatMonth(period) })),
  ];
  els.period.innerHTML = options
    .map((option) => `<option value="${option.value}">${escapeHtml(option.label)}</option>`)
    .join('');
  if (!options.some((option) => option.value === filter.period)) filter.period = 'all';
  els.period.value = filter.period;
}

function renderStats() {
  const items = expensesInPeriod();
  const total = items.reduce((sum, expense) => sum + expense.amount, 0);

  els.total.textContent = formatMoney(total);
  els.count.textContent = String(items.length);
  els.avg.textContent = items.length ? formatMoney(total / items.length) : '—';

  const sumsByCategory = new Map();
  for (const expense of items) {
    sumsByCategory.set(expense.category, (sumsByCategory.get(expense.category) || 0) + expense.amount);
  }
  const rows = [...sumsByCategory.entries()]
    .map(([id, sum]) => ({
      cat: categoryById.get(id) || { id, name: id, color: '#bcc3d2' },
      sum,
    }))
    .sort((a, b) => b.sum - a.sum);

  if (rows.length) {
    els.top.textContent = rows[0].cat.name;
    els.topSum.textContent = formatMoney(rows[0].sum);
  } else {
    els.top.textContent = '—';
    els.topSum.textContent = '';
  }

  renderDonut(rows, total);
  renderLegend(rows, total);
  renderBars(items);
}

function renderDonut(rows, total) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const track = '<circle class="donut-track" cx="110" cy="110" r="80"/>';
  const gap = rows.length > 1 ? 2 : 0;
  let accumulated = 0;
  const segments = rows.map((row) => {
    const fraction = total ? row.sum / total : 0;
    const length = Math.max(fraction * circumference - gap, 0.6);
    const offset = -accumulated * circumference;
    accumulated += fraction;
    return `<circle cx="110" cy="110" r="${radius}" fill="none" stroke="${row.cat.color}" stroke-width="26" `
      + `stroke-dasharray="${length.toFixed(2)} ${(circumference - length).toFixed(2)}" `
      + `stroke-dashoffset="${offset.toFixed(2)}" transform="rotate(-90 110 110)"/>`;
  }).join('');

  const center = `<text class="donut-label" x="110" y="100" text-anchor="middle">за период</text>`
    + `<text class="donut-value" x="110" y="127" text-anchor="middle">${escapeHtml(formatMoney(Math.round(total)))}</text>`;

  els.donut.innerHTML = track + segments + center;
}

function renderLegend(rows, total) {
  if (!rows.length) {
    els.legend.innerHTML = '<li class="legend-empty">Нет расходов за выбранный период</li>';
    return;
  }
  els.legend.innerHTML = rows.map(({ cat, sum }) => {
    const percent = total ? Math.round((sum / total) * 100) : 0;
    return `<li>
      <span class="legend-name">${categoryIconHtml(cat.id, cat.color)}<span class="legend-text">${escapeHtml(cat.name)}</span></span>
      <span class="legend-sum">${escapeHtml(formatMoney(sum))}</span>
      <span class="legend-pct">${percent}%</span>
    </li>`;
  }).join('');
}

function renderBars(items) {
  let buckets;
  let labelEvery = 1;

  if (filter.period === 'all') {
    const sumsByMonth = new Map();
    for (const expense of items) {
      const key = expense.date.slice(0, 7);
      sumsByMonth.set(key, (sumsByMonth.get(key) || 0) + expense.amount);
    }
    buckets = [...sumsByMonth.keys()].sort().map((key) => ({
      label: shortMonth(key),
      sum: sumsByMonth.get(key),
      title: formatMonth(key),
    }));
    els.barsTitle.textContent = 'Расходы по месяцам';
    labelEvery = buckets.length > 14 ? 2 : 1;
  } else {
    const [year, month] = filter.period.split('-').map(Number);
    const daysInMonth = new Date(year, month, 0).getDate();
    const sumsByDay = new Array(daysInMonth).fill(0);
    for (const expense of items) {
      sumsByDay[Number(expense.date.slice(8, 10)) - 1] += expense.amount;
    }
    buckets = sumsByDay.map((sum, index) => ({
      label: String(index + 1),
      sum,
      title: formatDate(`${filter.period}-${String(index + 1).padStart(2, '0')}`),
    }));
    els.barsTitle.textContent = 'Расходы по дням';
    labelEvery = daysInMonth > 16 ? 5 : 1;
  }

  const max = buckets.reduce((acc, bucket) => Math.max(acc, bucket.sum), 0);
  if (!max) {
    els.bars.innerHTML = '<p class="bars-empty">Нет расходов за выбранный период</p>';
    return;
  }

  els.bars.innerHTML = buckets.map((bucket, index) => {
    const height = bucket.sum ? Math.max(2, (bucket.sum / max) * 100) : 0;
    const showLabel = index === 0 || (index + 1) % labelEvery === 0;
    return `<div class="bar-col" title="${escapeHtml(bucket.title)}: ${escapeHtml(formatMoney(bucket.sum))}">
      <div class="bar-track"><div class="bar" style="height:${height}%"></div></div>
      <span class="bar-label">${showLabel ? escapeHtml(bucket.label) : ''}</span>
    </div>`;
  }).join('');
}

function renderList() {
  const query = filter.search.trim().toLowerCase();
  let items = [...expensesInPeriod()];
  if (filter.category !== 'all') {
    items = items.filter((expense) => expense.category === filter.category);
  }
  if (query) {
    items = items.filter((expense) => {
      const category = categoryById.get(expense.category);
      const inNote = (expense.note || '').toLowerCase().includes(query);
      const inCategory = category ? category.name.toLowerCase().includes(query) : false;
      return inNote || inCategory;
    });
  }
  items.sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);

  els.emptyList.hidden = items.length > 0;
  els.list.innerHTML = items.map(renderExpenseRow).join('');
}

function renderExpenseRow(expense) {
  const category = categoryById.get(expense.category) || { id: expense.category, name: expense.category, color: '#bcc3d2' };
  return `<li class="expense" data-id="${escapeHtml(expense.id)}">
    <span class="expense-icon" style="background:${category.color}22">${categoryIconHtml(category.id, category.color)}</span>
    <div class="expense-main">
      <div class="expense-title">${escapeHtml(category.name)}</div>
      ${expense.note ? `<div class="expense-note">${escapeHtml(expense.note)}</div>` : ''}
    </div>
    <div class="expense-meta">
      <div class="expense-sum">${escapeHtml(formatMoney(expense.amount))}</div>
      <div class="expense-date">${escapeHtml(formatDate(expense.date))}</div>
    </div>
    <div class="expense-actions">
      <button type="button" class="icon-btn" data-action="edit" title="Изменить" aria-label="Изменить">✎</button>
      <button type="button" class="icon-btn danger" data-action="delete" title="Удалить" aria-label="Удалить">✕</button>
    </div>
  </li>`;
}

function renderAll() {
  renderPeriods();
  renderStats();
  renderList();
}

function resetForm(keepContext) {
  editingId = null;
  els.amount.value = '';
  els.note.value = '';
  if (!keepContext) {
    els.date.value = todayISO();
    els.category.value = CATEGORIES[0].id;
  }
  els.formTitle.textContent = 'Новый расход';
  els.submitBtn.textContent = 'Добавить расход';
  els.cancelBtn.hidden = true;
  els.amount.focus();
}

function startEdit(id) {
  const expense = expenses.find((item) => item.id === id);
  if (!expense) return;
  editingId = id;
  els.amount.value = expense.amount;
  els.category.value = expense.category;
  els.date.value = expense.date;
  els.note.value = expense.note || '';
  els.formTitle.textContent = 'Редактирование расхода';
  els.submitBtn.textContent = 'Сохранить изменения';
  els.cancelBtn.hidden = false;
  els.form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  els.amount.focus();
}

function handleFormSubmit(event) {
  event.preventDefault();
  const amount = Math.round(Number(els.amount.value) * 100) / 100;
  if (!Number.isFinite(amount) || amount <= 0) {
    els.amount.focus();
    els.amount.setAttribute('aria-invalid', 'true');
    return;
  }
  els.amount.removeAttribute('aria-invalid');

  const date = els.date.value || todayISO();
  const category = categoryById.has(els.category.value) ? els.category.value : 'other';
  const note = els.note.value.trim();

  if (editingId) {
    const expense = expenses.find((item) => item.id === editingId);
    if (expense) Object.assign(expense, { amount, category, date, note, updatedAt: Date.now() });
    resetForm(false);
  } else {
    const now = Date.now();
    expenses.push({ id: uid(), amount, category, date, note, createdAt: now, updatedAt: now });
    resetForm(true);
  }

  saveExpenses();
  renderAll();
  scheduleSync();
}

function handleListClick(event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const row = button.closest('.expense');
  if (!row) return;
  const id = row.dataset.id;

  if (button.dataset.action === 'edit') {
    startEdit(id);
    return;
  }

  if (button.dataset.action === 'delete') {
    const expense = expenses.find((item) => item.id === id);
    if (!expense) return;
    const name = categoryById.get(expense.category)?.name || expense.category;
    if (!confirm(`Удалить расход «${name}» на ${formatMoney(expense.amount)}?`)) return;
    expenses = expenses.filter((item) => item.id !== id);
    deletedIds[id] = Date.now();
    saveDeletedIds();
    if (editingId === id) resetForm(false);
    saveExpenses();
    renderAll();
    scheduleSync();
  }
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  const text = String(value);
  return /[";\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function exportCsv() {
  if (!expenses.length) {
    alert('Пока нет расходов для экспорта.');
    return;
  }
  const rows = [['Дата', 'Категория', 'Сумма', 'Комментарий']];
  const sorted = [...expenses].sort((a, b) => a.date.localeCompare(b.date));
  for (const expense of sorted) {
    const category = categoryById.get(expense.category);
    rows.push([
      expense.date,
      category ? category.name : expense.category,
      expense.amount.toFixed(2).replace('.', ','),
      expense.note || '',
    ]);
  }
  const csv = '\uFEFF' + rows.map((row) => row.map(csvCell).join(';')).join('\r\n');
  downloadFile(`expenses-${todayISO()}.csv`, csv, 'text/csv;charset=utf-8');
}

function exportJson() {
  if (!expenses.length) {
    alert('Пока нет расходов для бэкапа.');
    return;
  }
  const payload = JSON.stringify({ version: 1, expenses }, null, 2);
  const filename = `expenses-backup-${todayISO()}.json`;
  let shared = false;
  try {
    if (navigator.canShare) {
      const file = new File([payload], filename, { type: 'application/json' });
      if (navigator.canShare({ files: [file] })) {
        shared = true;
        navigator.share({ files: [file], title: 'Бэкап расходов' }).catch(() => {});
      }
    }
  } catch {
    shared = false;
  }
  if (!shared) downloadFile(filename, payload, 'application/json');
}

async function importJson() {
  const file = els.importInput.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    const list = Array.isArray(data) ? data : data && data.expenses;
    if (!Array.isArray(list)) throw new Error('bad format');
    const imported = list.map(normalizeExpense).filter(Boolean);
    if (!imported.length) throw new Error('empty');
    openBackupDialog(imported);
  } catch {
    alert('Не удалось прочитать файл. Нужен бэкап, созданный этим приложением.');
  } finally {
    els.importInput.value = '';
  }
}

function plural(count, one, few, many) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}

function validDateISO(year, month, day) {
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function parseDateToken(token) {
  const value = token.trim().toLowerCase();
  const now = new Date();
  if (value === 'сегодня') return todayISO();
  if (value === 'вчера' || value === 'позавчера') {
    const date = new Date(now);
    date.setDate(date.getDate() - (value === 'вчера' ? 1 : 2));
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }
  let match = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match) return validDateISO(Number(match[1]), Number(match[2]), Number(match[3]));
  match = value.match(/^(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?$/);
  if (match) {
    let year = match[3] ? Number(match[3]) : now.getFullYear();
    if (year < 100) year += 2000;
    return validDateISO(year, Number(match[2]), Number(match[1]));
  }
  return null;
}

function parseAmountToken(token) {
  const cleaned = token
    .trim()
    .toLowerCase()
    .replace(/₽/g, '')
    .replace(/(руб\.?|р\.?)$/u, '')
    .replace(/\s+/g, '')
    .replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const value = Math.round(Number(cleaned) * 100) / 100;
  return value > 0 ? value : null;
}

function matchCategory(text) {
  const word = text.toLowerCase().replace(/ё/g, 'е');
  for (const [categoryId, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const keyword of keywords) {
      const stem = keyword.replace(/ё/g, 'е');
      if (word === stem) return categoryId;
      if (word.length >= 4 && stem.length >= 4 && (word.startsWith(stem) || stem.startsWith(word))) {
        return categoryId;
      }
    }
  }
  return null;
}

function resolveCategory(text) {
  const value = text.trim().toLowerCase().replace(/ё/g, 'е');
  if (!value) return null;
  if (categoryById.has(value)) return value;
  for (const category of CATEGORIES) {
    const name = category.name.toLowerCase().replace(/ё/g, 'е');
    if (name === value || name.includes(value) || value.includes(name)) return category.id;
  }
  return matchCategory(value);
}

function parseQuickLine(rawLine) {
  const line = rawLine.trim();
  if (!line) return null;
  if (/^дата\s*;/i.test(line)) return { skip: true };
  if (line.includes(';') || line.includes('\t')) {
    const parts = line.split(/[;\t]/).map((part) => part.trim());
    if (parts.length >= 3) {
      const date = parseDateToken(parts[0]);
      const category = resolveCategory(parts[1]);
      const amount = parseAmountToken(parts[2]);
      if (date && category && amount) {
        return {
          entry: {
            date,
            category,
            amount,
            note: parts.slice(3).join(' ').trim().slice(0, 100),
          },
        };
      }
      return { error: 'нужен формат: дата;категория;сумма;комментарий' };
    }
  }

  const tokens = line.split(/\s+/);
  const consumed = new Set();
  let date = todayISO();
  let dateFound = false;
  let amount = null;

  tokens.forEach((token, index) => {
    if (!dateFound) {
      const parsedDate = parseDateToken(token);
      if (parsedDate) {
        date = parsedDate;
        dateFound = true;
        consumed.add(index);
        return;
      }
    }
    if (amount === null) {
      const parsedAmount = parseAmountToken(token);
      if (parsedAmount !== null) {
        amount = parsedAmount;
        consumed.add(index);
      }
    }
  });

  if (amount === null) return { error: 'не нашёл сумму' };

  let category = null;
  tokens.forEach((token, index) => {
    if (category || consumed.has(index)) return;
    const matched = matchCategory(token);
    if (matched) {
      category = matched;
      consumed.add(index);
    }
  });

  const note = tokens.filter((_, index) => !consumed.has(index)).join(' ').trim().slice(0, 100);
  return { entry: { date, category: category || 'other', amount, note } };
}

function parseQuickText(text) {
  const entries = [];
  const errors = [];
  for (const rawLine of text.split(/\r?\n/)) {
    const result = parseQuickLine(rawLine);
    if (!result || result.skip) continue;
    if (result.error) {
      errors.push({ line: rawLine.trim(), message: result.error });
    } else {
      entries.push(result.entry);
    }
  }
  return { entries, errors };
}

function renderQuickPreview() {
  if (!quickState.entries.length) {
    els.quickPreview.innerHTML = '';
    return;
  }
  const options = CATEGORIES.map(
    (category) => `<option value="${category.id}">${escapeHtml(category.name)}</option>`,
  ).join('');
  els.quickPreview.innerHTML = quickState.entries.map((entry, index) => `
    <li>
      <select class="qp-category" data-index="${index}" aria-label="Категория">${options}</select>
      <span class="qp-amount">${escapeHtml(formatMoney(entry.amount))}</span>
      <span class="qp-date">${escapeHtml(formatDate(entry.date))}</span>
      ${entry.note ? `<span class="qp-note">${escapeHtml(entry.note)}</span>` : ''}
    </li>`).join('');
  els.quickPreview.querySelectorAll('select').forEach((select) => {
    select.value = quickState.entries[Number(select.dataset.index)].category;
  });
}

function updateQuickButton() {
  const count = quickState.entries.length;
  els.quickAdd.disabled = count === 0;
  els.quickAdd.textContent = count
    ? `Добавить ${count} ${plural(count, 'расход', 'расхода', 'расходов')}`
    : 'Добавить';
  els.quickPreview.hidden = count === 0;
  els.quickErrors.hidden = quickState.errors.length === 0;
  els.quickErrors.textContent = quickState.errors.length
    ? `Не разобрано: ${quickState.errors.map((item) => `«${item.line}» — ${item.message}`).join('; ')}`
    : '';
}

function handleQuickInput() {
  quickState = parseQuickText(els.quickText.value);
  renderQuickPreview();
  updateQuickButton();
}

function handleQuickPreviewChange(event) {
  const select = event.target.closest('select.qp-category');
  if (!select) return;
  const entry = quickState.entries[Number(select.dataset.index)];
  if (entry) entry.category = select.value;
}

function openQuickDialog() {
  els.modalTitle.textContent = 'Быстрый ввод';
  els.quickHint.hidden = false;
  els.quickText.hidden = false;
  els.backupSummary.hidden = true;
  els.quickAdd.hidden = false;
  els.backupMerge.hidden = true;
  els.backupReplace.hidden = true;
  els.syncPanel.hidden = true;
  els.quickAdd.disabled = true;
  els.quickAdd.textContent = 'Добавить';
  els.quickPreview.hidden = true;
  els.quickErrors.hidden = true;
  els.quickPreview.innerHTML = '';
  els.quickErrors.textContent = '';
  els.quickText.value = '';
  quickState = { entries: [], errors: [] };
  els.modal.hidden = false;
  els.quickText.focus();
}

function openBackupDialog(imported) {
  pendingBackup = imported;
  const existingIds = new Set(expenses.map((item) => item.id));
  const seen = new Set();
  let newCount = 0;
  for (const item of imported) {
    if (!existingIds.has(item.id) && !seen.has(item.id)) newCount += 1;
    seen.add(item.id);
  }
  els.modalTitle.textContent = 'Импорт бэкапа';
  els.quickHint.hidden = true;
  els.quickText.hidden = true;
  els.quickPreview.hidden = true;
  els.quickErrors.hidden = true;
  els.quickAdd.hidden = true;
  els.backupSummary.hidden = false;
  els.backupSummary.textContent = `В файле ${imported.length} ${plural(imported.length, 'запись', 'записи', 'записей')}: новых — ${newCount}, уже есть — ${imported.length - newCount}.`;
  els.backupMerge.hidden = false;
  els.backupMerge.disabled = newCount === 0;
  els.backupReplace.hidden = false;
  els.syncPanel.hidden = true;
  els.modal.hidden = false;
  els.backupMerge.focus();
}

function closeModal() {
  els.modal.hidden = true;
  pendingBackup = null;
  quickState = { entries: [], errors: [] };
}

function commitQuick() {
  if (!quickState.entries.length) return;
  const base = Date.now();
  quickState.entries.forEach((entry, index) => {
    expenses.push({
      id: uid(),
      amount: entry.amount,
      category: entry.category,
      date: entry.date,
      note: entry.note,
      createdAt: base + index,
      updatedAt: base + index,
    });
  });
  saveExpenses();
  renderAll();
  closeModal();
  scheduleSync();
}

function handleBackupMerge() {
  if (!pendingBackup) return;
  const seen = new Set(expenses.map((item) => item.id));
  const added = [];
  for (const item of pendingBackup) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    added.push(item);
    delete deletedIds[item.id];
  }
  expenses = [...expenses, ...added];
  saveExpenses();
  renderAll();
  closeModal();
  scheduleSync();
}

function handleBackupReplace() {
  if (!pendingBackup) return;
  const importedIds = new Set(pendingBackup.map((item) => item.id));
  const removedAt = Date.now();
  for (const item of pendingBackup) {
    delete deletedIds[item.id];
  }
  for (const item of expenses) {
    if (!importedIds.has(item.id)) deletedIds[item.id] = removedAt;
  }
  expenses = pendingBackup;
  saveDeletedIds();
  saveExpenses();
  renderAll();
  closeModal();
  scheduleSync();
}

function updateMaximizedState() {
  document.body.classList.toggle('has-maximized', Boolean(document.querySelector('.panel.is-maximized')));
}

function addTaskbarItem(panelKey) {
  if (els.taskbar.querySelector(`[data-panel="${panelKey}"]`)) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'taskbar-item';
  button.dataset.panel = panelKey;
  button.textContent = PANEL_TITLES[panelKey];
  els.taskbar.appendChild(button);
  els.taskbar.hidden = false;
  document.body.classList.add('has-taskbar');
}

function handleWindowControl(event) {
  const button = event.target.closest('.win-btn');
  if (!button) return;
  const panel = button.closest('.panel');
  if (!panel) return;
  const action = button.dataset.win;

  if (action === 'min') {
    panel.classList.toggle('is-minimized');
    return;
  }

  if (action === 'max') {
    panel.classList.remove('is-minimized');
    panel.classList.toggle('is-maximized');
    updateMaximizedState();
    return;
  }

  if (action === 'close') {
    const panelKey = Object.keys(PANEL_TITLES).find((key) => panel.classList.contains(key));
    panel.classList.remove('is-minimized', 'is-maximized');
    panel.hidden = true;
    updateMaximizedState();
    if (panelKey) addTaskbarItem(panelKey);
  }
}

function handleTaskbarClick(event) {
  const button = event.target.closest('.taskbar-item');
  if (!button) return;
  const panel = document.querySelector(`.panel.${button.dataset.panel}`);
  if (panel) panel.hidden = false;
  button.remove();
  if (!els.taskbar.children.length) {
    els.taskbar.hidden = true;
    document.body.classList.remove('has-taskbar');
  }
}

function localSyncState() {
  return { version: 2, expenses, deleted: { ...deletedIds } };
}

function normalizeSyncState(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const list = Array.isArray(source.expenses) ? source.expenses : [];
  const expenseList = list.map(normalizeExpense).filter(Boolean);
  const deleted = {};
  if (source.deleted && typeof source.deleted === 'object' && !Array.isArray(source.deleted)) {
    for (const [id, ts] of Object.entries(source.deleted)) {
      if (typeof ts === 'number' && Number.isFinite(ts)) deleted[id] = ts;
    }
  }
  return { version: 2, expenses: expenseList, deleted };
}

function mergeSyncStates(first, second) {
  const byId = new Map();
  for (const expense of [...first.expenses, ...second.expenses]) {
    const previous = byId.get(expense.id);
    if (!previous || (expense.updatedAt || 0) > (previous.updatedAt || 0)) byId.set(expense.id, expense);
  }
  const deleted = { ...first.deleted };
  for (const [id, ts] of Object.entries(second.deleted)) {
    if (!deleted[id] || ts > deleted[id]) deleted[id] = ts;
  }
  for (const id of Object.keys(deleted)) byId.delete(id);
  return { version: 2, expenses: [...byId.values()], deleted };
}

function syncSignature(state) {
  const sortedExpenses = [...state.expenses].sort((a, b) => a.id.localeCompare(b.id));
  const sortedDeleted = Object.fromEntries(Object.entries(state.deleted).sort(([a], [b]) => a.localeCompare(b)));
  return JSON.stringify({ expenses: sortedExpenses, deleted: sortedDeleted });
}

async function githubRequest(path, options = {}) {
  const response = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${syncSettings.token}`,
      ...(options.headers || {}),
    },
  });
  if (!response.ok) {
    const error = new Error(response.status === 401 ? 'неверный токен' : `GitHub ответил ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

function updateSyncStatusText() {
  if (!els.syncStatus) return;
  els.syncStatus.classList.toggle('is-error', syncStatus.state === 'error');
  let text;
  if (!syncSettings.token) {
    text = 'Синхронизация выключена: расходы хранятся только в этом браузере.';
  } else if (syncStatus.state === 'syncing') {
    text = 'Синхронизация…';
  } else if (syncStatus.state === 'error') {
    text = `Ошибка синхронизации: ${syncStatus.message}. Данные сохранены локально, попробуем позже.`;
  } else if (syncStatus.state === 'ok') {
    const time = syncSettings.lastSync
      ? new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(syncSettings.lastSync))
      : '—';
    text = `Синхронизировано (${time}). Гист: ${syncSettings.gistId}.`;
  } else {
    text = 'Синхронизация подключена. Нажмите «Синхронизировать».';
  }
  els.syncStatus.textContent = text;
}

function updateSyncUi() {
  if (els.syncDot) els.syncDot.className = `sync-dot sync-${syncStatus.state}`;
  updateSyncStatusText();
}

function setSyncStatus(state, message) {
  syncStatus = { state, message: message || '' };
  updateSyncUi();
}

async function syncNow() {
  if (!syncSettings.token) return false;
  if (syncInFlight) {
    scheduleSync();
    return false;
  }
  syncInFlight = true;
  setSyncStatus('syncing');
  try {
    if (!syncSettings.gistId) {
      try {
        const gists = await githubRequest('/gists?per_page=100');
        if (Array.isArray(gists)) {
          const match = gists.find((gist) => gist.description === 'Расходы — данные приложения'
            && gist.files && gist.files['expenses.json'])
            || gists.find((gist) => gist.files && gist.files['expenses.json']);
          if (match) {
            syncSettings.gistId = match.id;
            saveSyncSettings();
          }
        }
      } catch (error) {
        if (error.status === 401) throw error;
      }
    }
    let remote = { version: 2, expenses: [], deleted: {} };
    if (syncSettings.gistId) {
      try {
        const gist = await githubRequest(`/gists/${syncSettings.gistId}`);
        const file = gist.files && gist.files['expenses.json'];
        if (file && file.content) {
          try {
            remote = normalizeSyncState(JSON.parse(file.content));
          } catch {
            remote = { version: 2, expenses: [], deleted: {} };
          }
        }
      } catch (error) {
        if (error.status === 404) {
          syncSettings.gistId = '';
          saveSyncSettings();
        } else {
          throw error;
        }
      }
    }
    const merged = mergeSyncStates(remote, localSyncState());
    const payload = JSON.stringify(merged, null, 2);
    if (!syncSettings.gistId) {
      const created = await githubRequest('/gists', {
        method: 'POST',
        body: JSON.stringify({
          description: 'Расходы — данные приложения',
          public: false,
          files: { 'expenses.json': { content: payload } },
        }),
      });
      syncSettings.gistId = created.id;
      saveSyncSettings();
    } else if (syncSignature(remote) !== syncSignature(merged)) {
      await githubRequest(`/gists/${syncSettings.gistId}`, {
        method: 'PATCH',
        body: JSON.stringify({ files: { 'expenses.json': { content: payload } } }),
      });
    }
    expenses = merged.expenses;
    deletedIds = merged.deleted;
    saveExpenses();
    saveDeletedIds();
    renderAll();
    syncSettings.lastSync = Date.now();
    saveSyncSettings();
    setSyncStatus('ok');
    return true;
  } catch (error) {
    setSyncStatus('error', error && error.message ? error.message : 'нет связи');
    return false;
  } finally {
    syncInFlight = false;
  }
}

function scheduleSync() {
  if (!syncSettings.token) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    syncNow();
  }, 400);
}

function openSyncDialog() {
  els.modalTitle.textContent = 'Синхронизация';
  els.quickHint.hidden = true;
  els.quickText.hidden = true;
  els.quickPreview.hidden = true;
  els.quickErrors.hidden = true;
  els.backupSummary.hidden = true;
  els.quickAdd.hidden = true;
  els.backupMerge.hidden = true;
  els.backupReplace.hidden = true;
  els.syncPanel.hidden = false;
  const connected = Boolean(syncSettings.token);
  els.syncToken.value = syncSettings.token || '';
  els.syncConnect.hidden = connected;
  els.syncPush.hidden = !connected;
  els.syncDisconnect.hidden = !connected;
  updateSyncStatusText();
  els.modal.hidden = false;
  if (!connected) els.syncToken.focus();
}

async function handleSyncConnect() {
  const token = els.syncToken.value.trim();
  if (!token) {
    setSyncStatus('error', 'вставьте токен GitHub');
    return;
  }
  syncSettings.token = token;
  syncSettings.gistId = '';
  saveSyncSettings();
  const ok = await syncNow();
  if (ok) {
    els.syncConnect.hidden = true;
    els.syncPush.hidden = false;
    els.syncDisconnect.hidden = false;
  }
}

function handleSyncDisconnect() {
  clearTimeout(syncTimer);
  syncSettings = { token: '', gistId: '', lastSync: 0 };
  saveSyncSettings();
  setSyncStatus('off');
  els.syncToken.value = '';
  els.syncConnect.hidden = false;
  els.syncPush.hidden = true;
  els.syncDisconnect.hidden = true;
}

function bindEvents() {
  els.form.addEventListener('submit', handleFormSubmit);
  els.cancelBtn.addEventListener('click', () => resetForm(false));
  els.period.addEventListener('change', () => {
    filter.period = els.period.value;
    renderStats();
    renderList();
  });
  els.search.addEventListener('input', () => {
    filter.search = els.search.value;
    renderList();
  });
  els.categoryFilter.addEventListener('change', () => {
    filter.category = els.categoryFilter.value;
    renderList();
  });
  els.list.addEventListener('click', handleListClick);
  els.exportCsv.addEventListener('click', exportCsv);
  els.exportJson.addEventListener('click', exportJson);
  els.importInput.addEventListener('change', importJson);
  els.quickOpen.addEventListener('click', openQuickDialog);
  els.quickText.addEventListener('input', handleQuickInput);
  els.quickPreview.addEventListener('change', handleQuickPreviewChange);
  els.quickAdd.addEventListener('click', commitQuick);
  els.backupMerge.addEventListener('click', handleBackupMerge);
  els.backupReplace.addEventListener('click', handleBackupReplace);
  els.syncOpen.addEventListener('click', openSyncDialog);
  els.syncConnect.addEventListener('click', handleSyncConnect);
  els.syncPush.addEventListener('click', () => {
    syncNow();
  });
  els.syncDisconnect.addEventListener('click', handleSyncDisconnect);
  els.modalCancel.addEventListener('click', closeModal);
  els.modal.addEventListener('click', (event) => {
    if (event.target === els.modal) closeModal();
  });
  document.addEventListener('click', handleWindowControl);
  els.taskbar.addEventListener('click', handleTaskbarClick);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!els.modal.hidden) {
      closeModal();
      return;
    }
    const maximized = document.querySelector('.panel.is-maximized');
    if (maximized) {
      maximized.classList.remove('is-maximized');
      updateMaximizedState();
    }
  });
}

function init() {
  fillCategorySelect(els.category, false);
  fillCategorySelect(els.categoryFilter, true);
  els.date.value = todayISO();
  bindEvents();
  renderAll();
  updateSyncUi();
  if (syncSettings.token) syncNow();
}

init();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
