// Прогресс хранится в localStorage телефона
const Store = {
  KEY: 'deutsch-app-v1',
  data: null,

  load() {
    try { this.data = JSON.parse(localStorage.getItem(this.KEY)) || {}; }
    catch (e) { this.data = {}; }
    this.data.sets = this.data.sets || {};       // setId -> {best: 0..1, done: bool}
    this.data.lessons = this.data.lessons || {}; // unitId -> true
    this.data.srs = this.data.srs || {};         // cardId -> {iv, ease, due, reps}
    this.data.errors = this.data.errors || {};   // qId -> {count, unitId, setId, idx}
    this.data.days = this.data.days || [];       // 'YYYY-MM-DD' дни активности
    this.data.myWords = this.data.myWords || []; // личная колода: {de, pl, ru}
    this.data.aiChat = this.data.aiChat || [];   // история «Разговора с ИИ» [{role, content}]
    return this.data;
  },

  pushChat(msg) {
    this.data.aiChat.push(msg);
    if (this.data.aiChat.length > 60) this.data.aiChat = this.data.aiChat.slice(-60);
    this.save();
  },

  save() { localStorage.setItem(this.KEY, JSON.stringify(this.data)); },

  touchToday() {
    const d = new Date().toISOString().slice(0, 10);
    if (!this.data.days.includes(d)) { this.data.days.push(d); this.save(); }
  },

  streak() {
    const days = new Set(this.data.days);
    let n = 0;
    const cur = new Date();
    if (!days.has(cur.toISOString().slice(0, 10))) cur.setDate(cur.getDate() - 1);
    while (days.has(cur.toISOString().slice(0, 10))) { n++; cur.setDate(cur.getDate() - 1); }
    return n;
  },

  setResult(setId, score) {
    const s = this.data.sets[setId] || { best: 0, done: false };
    s.best = Math.max(s.best, score);
    s.done = s.done || score >= 0.8;
    this.data.sets[setId] = s;
    this.touchToday();
    this.save();
  },

  lessonRead(unitId) { this.data.lessons[unitId] = true; this.touchToday(); this.save(); },

  hasMyWord(de) {
    const n = de.toLowerCase();
    return this.data.myWords.some(w => w.de.toLowerCase() === n ||
      w.de.toLowerCase().replace(/^(der|die|das) /, '') === n);
  },

  addMyWord(card) { this.data.myWords.push(card); this.touchToday(); this.save(); },

  addError(qId, meta) {
    const e = this.data.errors[qId] || { count: 0, ...meta };
    e.count++;
    this.data.errors[qId] = e;
    this.save();
  },

  clearError(qId) {
    const e = this.data.errors[qId];
    if (!e) return;
    e.count--;
    if (e.count <= 0) delete this.data.errors[qId];
    this.save();
  },

  unitProgress(unit) {
    if (!unit.sets) return 0;
    let p = this.data.lessons[unit.id] ? 1 : 0;
    unit.sets.forEach(s => { if (this.data.sets[s.id] && this.data.sets[s.id].done) p++; });
    return p / (unit.sets.length + 1);
  },
};
