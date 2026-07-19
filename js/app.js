Store.load();

const view = document.getElementById('view');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function findSet(setId) {
  if (setId === 'warmup') return { set: buildWarmup(10), unit: null };
  if (setId === 'casedrill') return { set: buildCaseDrill(10), unit: null };
  for (const u of UNITS) {
    if (!u.sets) continue;
    for (const s of u.sets) if (s.id === setId) return { set: s, unit: u };
  }
  return null;
}

function gapify(q) {
  return q.replace(/___/g, '<span class="gap">&nbsp;</span>');
}

/* ---------- router ---------- */
function route() {
  const hash = location.hash || '#/home';
  const [_, page, arg, arg2] = hash.split('/');
  document.querySelectorAll('#tabbar a').forEach(a => {
    a.classList.toggle('active', hash.startsWith('#/' + a.dataset.tab) ||
      (a.dataset.tab === 'units' && (page === 'unit' || page === 'quiz')) ||
      (a.dataset.tab === 'cards' && page === 'deck'));
  });
  window.scrollTo(0, 0);
  if (page === 'home') renderHome();
  else if (page === 'units') renderUnits();
  else if (page === 'unit') renderUnit(arg);
  else if (page === 'quiz') startQuiz(arg);
  else if (page === 'mistakes') startMistakes();
  else if (page === 'cards') renderDecks();
  else if (page === 'deck') startDeck(arg);
  else if (page === 'progress') renderProgress();
  else if (page === 'settings') renderSettings();
  else if (page === 'writing') arg ? renderWritingTask(arg) : renderWriting();
  else if (page === 'aichat') renderAiChat();
  else renderHome();
}
window.addEventListener('hashchange', route);

/* ---------- главная ---------- */
function renderHome() {
  const due = SRS.dueCount();
  const streak = Store.streak();
  const errCount = Object.values(Store.data.errors).reduce((a, e) => a + Math.min(e.count, 3), 0);
  const active = UNITS.filter(u => u.status === 'active');
  let next = active.find(u => Store.unitProgress(u) < 1) || active[0];

  view.innerHTML = `
    <div class="row"><h1 class="grow">Hallo, Valentina! 👋</h1>
      <a href="#/settings" style="font-size:22px;text-decoration:none" aria-label="Настройки">⚙️</a></div>
    <div class="statgrid">
      <div class="stat"><div class="num">${streak}</div><div class="lbl">дней подряд</div></div>
      <div class="stat"><div class="num">${due}</div><div class="lbl">карточек ждут</div></div>
      <div class="stat"><div class="num">${SRS.learnedCount()}</div><div class="lbl">слов выучено</div></div>
    </div>
    <div class="card tappable" onclick="location.hash='#/unit/${next.id}'">
      <div class="badge">Продолжить</div>
      <h2 style="margin:8px 0 4px">Юнит ${next.n}. ${esc(next.title)}</h2>
      <div class="progressbar"><div style="width:${Math.round(Store.unitProgress(next) * 100)}%"></div></div>
    </div>
    <a class="btn" href="#/quiz/warmup">🔥 Разминка: спряжение и формы (3 мин)</a>
    <a class="btn" href="#/quiz/casedrill">⚖️ Дрилл падежей (3 мин)</a>
    <a class="btn secondary" href="#/writing">✍️ Письмо с проверкой ИИ</a>
    <a class="btn secondary" href="#/aichat">💬 Разговор с ИИ</a>
    ${due > 0 ? `<a class="btn secondary" href="#/cards">🃏 Повторить карточки (${due})</a>` : ''}
    ${errCount > 0 ? `<a class="btn ghost" href="#/mistakes">🩹 Работа над ошибками (${errCount})</a>` : ''}
    <p class="sub mt">Юниты 1–4 зачтены по результатам теста 10.06.2026. Твои цели сейчас: аккузатив → отделяемые глаголы → датив.</p>`;
}

/* ---------- юниты ---------- */
function renderUnits() {
  view.innerHTML = '<h1>Программа A1</h1>' + UNITS.map(u => {
    const p = Store.unitProgress(u);
    if (u.status === 'passed')
      return `<div class="card"><div class="row"><div class="grow"><b>Юнит ${u.n}.</b> ${esc(u.title)}</div><span class="badge done">зачтено ✓</span></div></div>`;
    if (u.status === 'planned')
      return `<div class="card" style="opacity:.55"><div class="row"><div class="grow"><b>Юнит ${u.n}.</b> ${esc(u.title)}</div><span class="badge locked">Phase 2</span></div></div>`;
    return `<div class="card tappable" onclick="location.hash='#/unit/${u.id}'">
      <div class="row"><div class="grow"><b>Юнит ${u.n}.</b> ${esc(u.title)}</div>
      <span class="badge">${p >= 1 ? '100%' : Math.round(p * 100) + '%'}</span></div>
      <div class="progressbar"><div style="width:${Math.round(p * 100)}%"></div></div>
    </div>`;
  }).join('');
}

function renderUnit(id) {
  const u = UNITS.find(x => x.id === id);
  if (!u || !u.sets) { location.hash = '#/units'; return; }
  const lessonDone = Store.data.lessons[u.id];
  Store.lessonRead(u.id);
  view.innerHTML = `
    <a href="#/units" class="sub">← Все юниты</a>
    <h1>Юнит ${u.n}. ${esc(u.title)}</h1>
    <div class="lesson">${u.lesson}</div>
    <h2>Упражнения</h2>
    ${u.sets.map(s => {
      const r = Store.data.sets[s.id];
      const badge = r && r.done ? `<span class="badge done">${Math.round(r.best * 100)}% ✓</span>`
        : r ? `<span class="badge warn">${Math.round(r.best * 100)}%</span>`
        : '<span class="badge">новое</span>';
      return `<div class="card tappable" onclick="location.hash='#/quiz/${s.id}'">
        <div class="row"><div class="grow">${esc(s.title)} <span class="sub">· ${s.items.length} заданий</span></div>${badge}</div>
      </div>`;
    }).join('')}`;
}

/* ---------- упражнения ---------- */
let quiz = null;

function startQuiz(setId) {
  const found = findSet(setId);
  if (!found) { location.hash = '#/units'; return; }
  // разминка собирается заново при каждом запуске — поэтому всегда разная
  quiz = { setId, unit: found.unit, title: found.set.title, items: found.set.items, i: 0, correct: 0, mistakes: false };
  renderQuestion();
}

function startMistakes() {
  const entries = Object.entries(Store.data.errors);
  const items = [];
  entries.forEach(([qId, e]) => {
    const found = findSet(e.setId);
    if (found && found.set.items[e.idx]) items.push({ ...found.set.items[e.idx], _qId: qId });
  });
  if (!items.length) { location.hash = '#/home'; return; }
  quiz = { setId: null, title: 'Работа над ошибками', items: items.sort(() => Math.random() - 0.5).slice(0, 10), i: 0, correct: 0, mistakes: true };
  renderQuestion();
}

function qId(idx) { return quiz.setId + ':' + idx; }

function renderQuestion() {
  if (quiz.i >= quiz.items.length) return renderQuizDone();
  const item = quiz.items[quiz.i];
  const pct = Math.round(quiz.i / quiz.items.length * 100);
  let body = '';
  if (item.type === 'mc') {
    body = `<div class="opts">${item.opts.map((o, i) =>
      `<button class="opt" onclick="answerMC(${i})">${esc(o)}</button>`).join('')}</div>`;
  } else if (item.type === 'fill') {
    body = `<input class="typer" id="fill-input" autocomplete="off" autocapitalize="off" placeholder="впиши ответ…"
        onkeydown="if(event.key==='Enter')answerFill()">
      <div class="umlauts">${['ä', 'ö', 'ü', 'ß'].map(c =>
        `<button onclick="insertChar('${c}')">${c}</button>`).join('')}</div>
      <button class="btn mt" onclick="answerFill()">Проверить</button>`;
  } else if (item.type === 'order') {
    quiz.picked = [];
    quiz.shuffled = item.words.map((w, i) => ({ w, i })).sort(() => Math.random() - 0.5);
    body = `<div class="answer-line" id="answer-line"></div>
      <div class="tiles" id="tiles">${quiz.shuffled.map((t, k) =>
        `<button class="tile" id="tile-${k}" onclick="pickTile(${k})">${esc(t.w)}</button>`).join('')}</div>
      <button class="btn mt" id="order-check" onclick="answerOrder()" disabled>Проверить</button>`;
  }
  view.innerHTML = `
    <div class="quiz-top">
      <a class="close" href="${quiz.unit ? '#/unit/' + quiz.unit.id : '#/home'}">✕</a>
      <div class="progressbar"><div style="width:${pct}%"></div></div>
      <span class="sub">${quiz.i + 1}/${quiz.items.length}</span>
    </div>
    <p class="sub">${esc(quiz.title)}</p>
    ${quiz.ai ? '<div class="feedback warn" style="margin-bottom:8px">🤖 Сгенерировано ИИ — может содержать ошибки. Сомневаешься в ответе? Нажми «Спросить ИИ» в разборе или сверься с уроком.</div>' : ''}
    <div class="quiz-q">${item.type === 'order' ? 'Собери предложение:' : gapify(item.q)}</div>
    <div id="quiz-body">${body}</div>
    <div id="quiz-feedback"></div>`;
  if (item.type === 'fill') setTimeout(() => document.getElementById('fill-input').focus(), 50);
}

function insertChar(c) {
  const inp = document.getElementById('fill-input');
  inp.value += c;
  inp.focus();
}

function norm(s) {
  return s.toLowerCase().trim().replace(/\s+/g, ' ').replace(/ß/g, 'ss');
}

function finishQuestion(ok, correctText) {
  const item = quiz.items[quiz.i];
  if (ok) quiz.correct++;
  // генерируемые дриллы не трекаем как ошибки: их задания каждый раз новые,
  // поэтому idx не указывает на стабильный вопрос
  const trackable = quiz.setId && quiz.setId !== 'warmup' && quiz.setId !== 'casedrill';
  const id = item._qId || (trackable ? qId(quiz.i) : null);
  if (id) {
    if (ok) Store.clearError(id);
    else if (!quiz.mistakes) Store.addError(id, { setId: quiz.setId, idx: quiz.i });
  }
  const fb = document.getElementById('quiz-feedback');
  fb.innerHTML = `
    <div class="feedback ${ok ? 'ok' : 'bad'}">
      <b>${ok ? 'Richtig! ✓' : 'Правильный ответ: ' + esc(correctText)}</b><br>${item.expl || ''}
    </div>
    ${quiz.ai && AI.enabled() ? '<button class="btn ghost mt" onclick="challengeAi()">🤖 Сомневаешься? Спросить ИИ про этот ответ</button><div id="challenge"></div>' : ''}
    <button class="btn mt" onclick="quiz.i++;renderQuestion()">Дальше →</button>`;
  fb.querySelector('.btn').focus();
}

async function challengeAi() {
  const item = quiz.items[quiz.i];
  const box = document.getElementById('challenge');
  box.innerHTML = '<p class="sub mt">🤖 Проверяю задание…</p>';
  try {
    const sys = `Ты — преподаватель немецкого. Проверь корректность этого тестового задания уровня A1 для русскоязычной студентки. Вопрос: "${item.q}". Варианты: ${JSON.stringify(item.opts || item.a)}. Заявленный правильный ответ: "${(item.opts ? item.opts[item.a] : item.a[0])}".
Это задание сгенерировано автоматически и могло содержать ошибку. По-русски, коротко: верный ли заявленный ответ? Если нет — укажи правильный и объясни правило (особенно артикли и падежи: der→den только муж. род в аккузативе; die/das не меняются; женский в дативе → der).`;
    const reply = await AI.chat([{ role: 'system', content: sys }]);
    box.innerHTML = `<div class="card mt" style="white-space:pre-wrap">${esc(reply)}</div>`;
  } catch (e) {
    box.innerHTML = `<div class="feedback bad mt">${esc(e.message)}</div>`;
  }
}

function answerMC(i) {
  const item = quiz.items[quiz.i];
  document.querySelectorAll('.opt').forEach((b, k) => {
    b.disabled = true;
    if (k === item.a) b.classList.add('correct');
    else if (k === i) b.classList.add('wrong');
  });
  finishQuestion(i === item.a, item.opts[item.a]);
}

function answerFill() {
  const item = quiz.items[quiz.i];
  const inp = document.getElementById('fill-input');
  if (!inp.value.trim()) return;
  const ok = item.a.some(a => norm(a) === norm(inp.value));
  inp.classList.add(ok ? 'ok' : 'bad');
  inp.disabled = true;
  finishQuestion(ok, item.a[0]);
}

function pickTile(k) {
  const t = quiz.shuffled[k];
  quiz.picked.push(t.w);
  document.getElementById('tile-' + k).classList.add('used');
  const line = document.getElementById('answer-line');
  line.innerHTML = quiz.picked.map(esc).map(w => `<span class="tile">${w}</span>`).join('');
  document.getElementById('order-check').disabled = quiz.picked.length !== quiz.items[quiz.i].words.length;
}

function answerOrder() {
  const item = quiz.items[quiz.i];
  const ok = quiz.picked.join(' ') === item.words.join(' ');
  finishQuestion(ok, item.words.join(' '));
}

function renderQuizDone() {
  const score = quiz.items.length ? quiz.correct / quiz.items.length : 0;
  if (quiz.setId && quiz.setId !== 'warmup') Store.setResult(quiz.setId, score);
  else Store.touchToday();
  const pct = Math.round(score * 100);
  const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '💪' : '🌱';
  const msg = pct >= 90 ? 'Ausgezeichnet!' : pct >= 70 ? 'Gut gemacht!' : 'Weiter üben — ошибки попали в «Работу над ошибками».';
  view.innerHTML = `
    <div class="center">
      <div class="big-emoji">${emoji}</div>
      <h1>${pct}%</h1>
      <p class="sub">${quiz.correct} из ${quiz.items.length} · ${msg}</p>
      <div class="mt">
        <button class="btn" onclick="startQuiz('${quiz.setId || 'warmup'}')" ${quiz.mistakes || quiz.ai ? 'style="display:none"' : ''}>Ещё раз</button>
        ${!quiz.ai && !quiz.mistakes && quiz.setId && quiz.setId !== 'warmup' && quiz.setId !== 'casedrill' && AI.enabled()
          ? `<button class="btn secondary" onclick="startAiQuiz('${quiz.setId}')">🤖 Ещё 5 новых заданий от ИИ</button>` : ''}
        <a class="btn secondary" href="${quiz.unit ? '#/unit/' + quiz.unit.id : '#/home'}">Готово</a>
      </div>
      <div id="ai-status"></div>
    </div>`;
}

async function startAiQuiz(setId) {
  const found = findSet(setId);
  if (!found) return;
  const st = document.getElementById('ai-status');
  st.innerHTML = '<p class="sub mt">🤖 Генерирую новые задания…</p>';
  try {
    const samples = found.set.items.filter(i => i.type === 'mc').slice(0, 3)
      .map(i => ({ q: i.q, opts: i.opts, a: i.a, expl: i.expl }));
    const items = await AI.genExercises(found.set.title, samples);
    quiz = { setId: null, ai: true, unit: found.unit, title: 'ИИ: ' + found.set.title, items, i: 0, correct: 0, mistakes: false };
    renderQuestion();
  } catch (e) {
    st.innerHTML = `<div class="feedback bad">${esc(e.message)}</div>`;
  }
}

/* ---------- настройки ---------- */
function renderSettings() {
  const k = AI.key();
  view.innerHTML = `
    <a href="#/home" class="sub">← Главная</a>
    <h1>Настройки</h1>
    <div class="card">
      <h2 style="margin-top:0">🤖 ИИ-функции (OpenAI)</h2>
      <p class="sub">Ключ хранится только на этом телефоне (localStorage) и отправляется только напрямую на api.openai.com. В интернете и в коде приложения его нет.</p>
      <input class="typer mt" id="api-key" type="password" placeholder="sk-…" value="${esc(k)}" autocomplete="off">
      <button class="btn mt" onclick="saveKey()">Сохранить ключ</button>
      ${k ? '<button class="btn ghost" onclick="AI.setKey(\'\');renderSettings()">Удалить ключ с устройства</button>' : ''}
      <p class="sub mt">${k ? '✅ Ключ сохранён — письмо и генерация заданий включены.' : 'Создай ключ на platform.openai.com → API keys. Поставь там же месячный лимит расходов ($2–3 хватит с запасом).'}</p>
    </div>`;
}

function saveKey() {
  const v = document.getElementById('api-key').value.trim();
  AI.setKey(v);
  renderSettings();
}

/* ---------- письмо ---------- */
function renderWriting() {
  view.innerHTML = `
    <a href="#/home" class="sub">← Главная</a>
    <h1>✍️ Письмо</h1>
    ${AI.enabled() ? '<p class="sub">Пиши по-немецки как получится — ИИ исправит и объяснит ошибки по-русски. Это главная тренировка перед экзаменом.</p>'
      : '<div class="feedback bad">Для проверки письма нужен ключ OpenAI — добавь его в <a href="#/settings">настройках ⚙️</a>. Задания можно посмотреть и без него.</div>'}
    ${WRITING_TASKS.map(w => `<div class="card tappable" onclick="location.hash='#/writing/${w.id}'">
      <b>${esc(w.title)}</b><br><span class="sub">${esc(w.task)}</span>
    </div>`).join('')}`;
}

function renderWritingTask(id) {
  const w = WRITING_TASKS.find(x => x.id === id);
  if (!w) { location.hash = '#/writing'; return; }
  view.innerHTML = `
    <a href="#/writing" class="sub">← Все задания</a>
    <h1>${esc(w.title)}</h1>
    <div class="card">${esc(w.task)}</div>
    <textarea class="typer" id="writing-text" rows="6" style="resize:vertical; min-height:140px"
      placeholder="Schreib hier auf Deutsch…"></textarea>
    <div class="umlauts">${['ä', 'ö', 'ü', 'ß'].map(c =>
      `<button onclick="insertWChar('${c}')">${c}</button>`).join('')}</div>
    <button class="btn mt" id="check-writing" onclick="checkWriting('${w.id}')" ${AI.enabled() ? '' : 'disabled'}>
      ${AI.enabled() ? 'Проверить ✨' : 'Нужен ключ в настройках ⚙️'}</button>
    <div id="writing-result"></div>`;
}

function insertWChar(c) {
  const t = document.getElementById('writing-text');
  t.value += c;
  t.focus();
}

async function checkWriting(id) {
  const w = WRITING_TASKS.find(x => x.id === id);
  const text = document.getElementById('writing-text').value.trim();
  if (!text) return;
  const btn = document.getElementById('check-writing');
  const out = document.getElementById('writing-result');
  btn.disabled = true;
  out.innerHTML = '<p class="sub mt">🤖 Проверяю…</p>';
  try {
    const res = await AI.checkWriting(w.task, text);
    Store.touchToday();
    out.innerHTML = `<div class="card mt" style="white-space:pre-wrap">${esc(res)}</div>`;
  } catch (e) {
    out.innerHTML = `<div class="feedback bad mt">${esc(e.message)}</div>`;
  }
  btn.disabled = false;
}

/* ---------- карточки ---------- */
function myDeck() {
  return { id: 'my', title: '⭐ Мои слова', cat: 'words', cards: Store.data.myWords };
}
// Обратная колода: те же фразы, но немецкий → смысл (тренировка понимания)
function revDeck() {
  const paar = DECKS.find(d => d.id === 'paar');
  return { id: 'paar-rev', title: '💬↩️ Фразы: понимание (DE→RU)', cat: 'phrases', rev: true, cards: paar.cards };
}
function allDecks() { return DECKS.concat([myDeck(), revDeck()]); }

function deckCard(d) {
  const q = SRS.queue(d).length;
  const learned = d.cards.filter((c, i) => {
    const s = Store.data.srs[SRS.cardId(d.id, i)];
    return s && s.iv >= 7;
  }).length;
  return `<div class="card tappable" onclick="location.hash='#/deck/${d.id}'">
    <div class="row"><div class="grow"><b>${esc(d.title)}</b><br>
    <span class="sub">${d.cards.length} карточек · выучено ${learned}</span></div>
    ${q ? `<span class="badge">${q} ждут</span>` : '<span class="badge done">✓</span>'}</div>
  </div>`;
}

function renderDecks() {
  const my = myDeck();
  view.innerHTML = `<h1>Карточки</h1>
    <p class="sub">Карточки возвращаются по алгоритму интервального повторения: сложные — чаще, лёгкие — реже.</p>
    <h2>Слова</h2>
    ${DECKS.filter(d => d.cat === 'words').map(deckCard).join('')}
    ${my.cards.length ? deckCard(my)
      : '<div class="card" style="opacity:.7"><b>⭐ Мои слова</b><br><span class="sub">Пока пусто. Открой колоду с фразами и нажми на любое слово в немецкой фразе — оно появится здесь.</span></div>'}
    <h2>Фразы и грамматика</h2>
    ${DECKS.filter(d => d.cat === 'phrases').map(deckCard).join('')}
    ${deckCard(revDeck())}`;
}

let session = null;
let cardChat = null;

function startDeck(deckId) {
  const deck = deckId === 'my' ? myDeck() : deckId === 'paar-rev' ? revDeck() : DECKS.find(d => d.id === deckId);
  if (!deck || !deck.cards.length) { location.hash = '#/cards'; return; }
  session = { deck, queue: SRS.queue(deck), done: 0 };
  renderCard();
}

function renderCard() {
  cardChat = { messages: [] };
  if (!session.queue.length) {
    view.innerHTML = `<div class="center"><div class="big-emoji">🎉</div>
      <h1>Готово!</h1><p class="sub">Повторено карточек: ${session.done}. Возвращайся, когда подойдёт время повторения.</p>
      <a class="btn mt" href="#/cards">К колодам</a></div>`;
    return;
  }
  const { card } = session.queue[0];
  const isCase = session.deck.isCase;
  const isPhrase = session.deck.id === 'paar' || session.deck.rev;
  const rev = session.deck.rev; // обратное направление: немецкий → смысл
  // во фразах каждое слово можно тапнуть и добавить в «Мои слова»
  const tappable = s => s.split(' ').map(w =>
    `<span class="word" data-w="${esc(w).replace(/"/g, '&quot;')}" onclick="event.stopPropagation();addWordEv(this)">${esc(w)}</span>`
  ).join(' ');
  const front = rev ? tappable(card.de) : esc(card.ru);
  const backMain = rev ? esc(card.ru) : (isPhrase ? tappable(card.de) : esc(card.de));
  const backExtra = card.pl && card.pl !== '—' ? card.pl : '';
  const chips = (card.topics || []).map(t => TOPICS[t]).filter(Boolean).map(t =>
    `<a class="badge" href="#/unit/${t.unit}">📖 ${t.name}</a>`).join(' ');
  view.innerHTML = `
    <div class="quiz-top">
      <a class="close" href="#/cards">✕</a>
      <div class="progressbar"><div style="width:${Math.round(session.done / (session.done + session.queue.length) * 100)}%"></div></div>
      <span class="sub">осталось ${session.queue.length}</span>
    </div>
    <p class="sub">${esc(session.deck.title)}</p>
    <div class="flashcard" id="fc" onclick="flipCard()">
      <div class="front">${front}</div>
      <div id="fc-back" style="display:none">
        <div class="back">${backMain}</div>
        ${backExtra ? `<div class="extra">${esc(backExtra)}</div>` : ''}
      </div>
      <div class="hint" id="fc-hint">${isCase ? 'какой падеж? — нажми, чтобы проверить' : rev ? 'что это значит? — нажми, чтобы проверить' : 'скажи по-немецки — нажми, чтобы проверить'}</div>
    </div>
    <div id="postflip" style="visibility:hidden">
      ${chips ? `<div class="chips">${chips}</div>` : ''}
      ${isPhrase ? '<p class="sub center" style="margin-bottom:10px">нажми на слово во фразе, чтобы добавить его в ⭐ Мои слова</p>' : ''}
      <div class="grade-row">
        <button class="btn again" onclick="gradeCard(0)">Снова<br><small>&lt;10 мин</small></button>
        <button class="btn good" onclick="gradeCard(1)">Хорошо</button>
        <button class="btn easy" onclick="gradeCard(2)">Легко</button>
      </div>
      ${AI.enabled() ? `
      <button class="btn ghost mt" id="ask-btn" onclick="toggleChat()">🤖 Спросить про эту карточку</button>
      <div class="card" id="chat-box" style="display:none">
        <div id="chat-msgs"></div>
        <input class="typer" id="chat-input" placeholder="Почему здесь mir? Можно ли сказать…?"
          onkeydown="if(event.key==='Enter')sendChat()">
        <button class="btn mt" id="chat-send" onclick="sendChat()">Спросить</button>
      </div>` : ''}
    </div>
    <div id="toast"></div>`;
}

function flipCard() {
  document.getElementById('fc-back').style.display = '';
  document.getElementById('fc-hint').style.display = 'none';
  document.getElementById('postflip').style.visibility = 'visible';
}

function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = `<div class="toast">${msg}</div>`;
  setTimeout(() => { t.innerHTML = ''; }, 2500);
}

/* --- тап по слову → в «Мои слова» (из карточки или из чата) --- */
async function addWordEv(el, context) {
  const raw = el.dataset.w.replace(/[.,!?…«»"’']/g, '').trim();
  if (!raw || el.classList.contains('added')) return;
  if (Store.hasMyWord(raw)) { toast('«' + esc(raw) + '» уже в Моих словах'); return; }
  const phrase = context || session.queue[0].card.de;
  el.classList.add('loading');
  let card = { de: raw, pl: 'из фразы: ' + phrase, ru: '(перевод добавится при повторении с ИИ)' };
  if (AI.enabled()) {
    try { card = await AI.lookupWord(raw, phrase); }
    catch (e) { toast(esc(e.message)); }
  }
  el.classList.remove('loading');
  // ИИ мог склеить отделяемый глагол (mach + aus → ausmachen) — проверяем дубль ещё раз
  if (Store.hasMyWord(card.de)) { toast('«' + esc(card.de) + '» уже в Моих словах'); return; }
  el.classList.add('added');
  Store.addMyWord(card);
  toast('⭐ ' + esc(card.de) + ' — добавлено в Мои слова');
}

/* --- чат на карточке --- */
function toggleChat() {
  const box = document.getElementById('chat-box');
  box.style.display = box.style.display === 'none' ? '' : 'none';
  if (box.style.display === '') document.getElementById('chat-input').focus();
}

function renderChatMsgs(typing) {
  const c = document.getElementById('chat-msgs');
  c.innerHTML = cardChat.messages.map(m =>
    `<div class="chat-msg ${m.role === 'user' ? 'me' : 'ai'}">${esc(m.content)}</div>`).join('') +
    (typing ? '<div class="chat-msg ai">…</div>' : '');
  c.scrollTop = c.scrollHeight;
}

async function sendChat() {
  const inp = document.getElementById('chat-input');
  const text = inp.value.trim();
  if (!text) return;
  const { card } = session.queue[0];
  inp.value = '';
  cardChat.messages.push({ role: 'user', content: text });
  renderChatMsgs(true);
  document.getElementById('chat-send').disabled = true;
  try {
    const sys = `Ты — преподаватель немецкого для русскоязычной студентки уровня A1 (знает презенс, аккузатив, датив, модальные и отделяемые глаголы, императив — не используй грамматику сильно выше). Она смотрит карточку:
Немецкий: ${card.de}
Перевод: ${card.ru}${card.pl && card.pl !== '—' ? '\nЗаметка: ' + card.pl : ''}
Отвечай по-русски, коротко (3–6 предложений), с примерами на немецком. Если она предлагает свой вариант фразы — честно скажи, правильный ли он, и почему.`;
    const reply = await AI.chat([{ role: 'system', content: sys }, ...cardChat.messages]);
    cardChat.messages.push({ role: 'assistant', content: reply });
  } catch (e) {
    cardChat.messages.push({ role: 'assistant', content: '⚠️ ' + e.message });
  }
  document.getElementById('chat-send').disabled = false;
  renderChatMsgs(false);
}

function gradeCard(g) {
  const item = session.queue.shift();
  SRS.answer(item.id, g);
  if (g === 0) session.queue.push(item); // вернётся в конце сессии
  else session.done++;
  renderCard();
}

/* ---------- прогресс ---------- */
function renderProgress() {
  const totalSets = UNITS.filter(u => u.sets).reduce((a, u) => a + u.sets.length, 0);
  const doneSets = Object.values(Store.data.sets).filter(s => s.done).length;
  const errs = Object.entries(Store.data.errors);
  const tagNames = {
    'akk': 'Аккузатив: артикли', 'akk-prep': 'Предлоги + Akk', 'akk-pron': 'Местоимения в Akk',
    'modal': 'Модальные глаголы', 'satzklammer': 'Порядок слов', 'sep': 'Отделяемые глаголы',
    'dat': 'Датив: глаголы', 'dat-prep': 'Предлоги + Dat', 'dat-pron': 'Местоимения в Dat',
    'dat-vs-akk': 'Датив vs аккузатив', 'konj': 'Спряжение',
  };
  const tagErr = {};
  errs.forEach(([id, e]) => {
    const f = findSet(e.setId);
    const item = f && f.set.items[e.idx];
    if (item) tagErr[item.tag] = (tagErr[item.tag] || 0) + e.count;
  });
  const weak = Object.entries(tagErr).sort((a, b) => b[1] - a[1]).slice(0, 5);
  view.innerHTML = `
    <h1>Прогресс</h1>
    <div class="statgrid">
      <div class="stat"><div class="num">${Store.streak()}</div><div class="lbl">дней подряд</div></div>
      <div class="stat"><div class="num">${doneSets}/${totalSets}</div><div class="lbl">упражнений сдано</div></div>
      <div class="stat"><div class="num">${SRS.learnedCount()}</div><div class="lbl">слов в долгой памяти</div></div>
    </div>
    <h2>Юниты</h2>
    ${UNITS.filter(u => u.status !== 'planned').map(u => {
      const p = u.status === 'passed' ? 1 : Store.unitProgress(u);
      return `<div class="card"><div class="row"><div class="grow"><b>Юнит ${u.n}</b> <span class="sub">${esc(u.title)}</span></div>
        <span class="sub">${u.status === 'passed' ? 'зачтено' : Math.round(p * 100) + '%'}</span></div>
        <div class="progressbar"><div style="width:${Math.round(p * 100)}%"></div></div></div>`;
    }).join('')}
    <h2>Слабые места</h2>
    ${weak.length ? weak.map(([tag, n]) =>
      `<div class="card"><div class="row"><div class="grow">${tagNames[tag] || tag}</div><span class="badge warn">${n} ошиб.</span></div></div>`
    ).join('') + '<a class="btn mt" href="#/mistakes">🩹 Работа над ошибками</a>'
    : '<p class="sub">Пока ошибок нет — или ты их все отработала. So gut! 🎉</p>'}`;
}

/* ---------- разговор с ИИ ---------- */
// Немецкие слова в ответах ИИ можно тапнуть → они уходят в «Мои слова»
function chatTappable(text, mi) {
  return text.split('\n').map(line => line.split(' ').map(tok =>
    /[A-Za-zÄÖÜäöüß]{2,}/.test(tok)
      ? `<span class="word" data-w="${esc(tok).replace(/"/g, '&quot;')}" data-mi="${mi}" onclick="addChatWord(this)">${esc(tok)}</span>`
      : esc(tok)
  ).join(' ')).join('<br>');
}

function addChatWord(el) {
  const mi = +el.dataset.mi;
  const ctx = (Store.data.aiChat[mi] || {}).content || '';
  addWordEv(el, ctx.slice(0, 300));
}

function renderAiChat() {
  const msgs = Store.data.aiChat;
  view.innerHTML = `
    <a href="#/home" class="sub">← Главная</a>
    <h1>💬 Разговор с ИИ</h1>
    ${AI.enabled()
      ? '<p class="sub">Пиши по-немецки или по-русски. ИИ отвечает простым немецким с подсказками и мягко поправляет ошибки. Нажми на любое немецкое слово в его ответе — оно добавится в ⭐ Мои слова.</p>'
      : '<div class="feedback bad">Для разговора нужен ключ OpenAI — добавь его в <a href="#/settings">настройках ⚙️</a>.</div>'}
    <div id="chat-msgs">${msgs.map((m, mi) =>
      `<div class="chat-msg ${m.role === 'user' ? 'me' : 'ai'}">${m.role === 'user' ? esc(m.content) : chatTappable(m.content, mi)}</div>`).join('')
      || '<p class="sub center">Начни разговор — например: «Hallo! Wie geht’s?» или спроси по-русски, как что-то сказать.</p>'}</div>
    <div id="chat-typing"></div>
    <textarea class="typer mt" id="aichat-input" rows="2" placeholder="Schreib hier… / или по-русски"
      ${AI.enabled() ? '' : 'disabled'}></textarea>
    <div class="umlauts">${['ä', 'ö', 'ü', 'ß'].map(c =>
      `<button onclick="var t=document.getElementById('aichat-input');t.value+='${c}';t.focus()">${c}</button>`).join('')}</div>
    <button class="btn mt" id="aichat-send" onclick="sendAiChat()" ${AI.enabled() ? '' : 'disabled'}>Отправить</button>
    ${msgs.length ? '<button class="btn ghost" onclick="if(confirm(\'Очистить историю разговора?\')){Store.data.aiChat=[];Store.save();renderAiChat();}">Очистить историю</button>' : ''}
    <div id="toast"></div>`;
  const box = document.getElementById('chat-msgs');
  box.scrollTop = box.scrollHeight;
  window.scrollTo(0, document.body.scrollHeight);
}

async function sendAiChat() {
  const inp = document.getElementById('aichat-input');
  const text = inp.value.trim();
  if (!text) return;
  Store.pushChat({ role: 'user', content: text });
  Store.touchToday();
  renderAiChat();
  document.getElementById('chat-typing').innerHTML = '<div class="chat-msg ai">…</div>';
  document.getElementById('aichat-send').disabled = true;
  try {
    const sys = `Ты — собеседник и преподаватель немецкого для русскоязычной студентки Валентины, уровень A1 (знает презенс, аккузатив, датив, модальные и отделяемые глаголы, императив, учит Perfekt). Партнёр у неё немец, темы её жизни: быт вдвоём, кухня, работа, документы на ПМЖ.
Правила:
1. Отвечай КОРОТКО (2–4 предложения) простым немецким уровня A1. После каждой немецкой фразы — русский перевод в скобках.
2. Если она пишет по-русски «как сказать…» — дай фразу + разбор.
3. Если в её немецком есть ошибка — сначала коротко поправь (✏️ правильно: …, потому что …), потом продолжи разговор.
4. Задавай встречный вопрос, чтобы разговор продолжался.
5. Никакого маркдауна — обычный текст.`;
    const history = Store.data.aiChat.slice(-12).map(m => ({ role: m.role, content: m.content }));
    const reply = await AI.chat([{ role: 'system', content: sys }, ...history]);
    Store.pushChat({ role: 'assistant', content: reply });
  } catch (e) {
    Store.pushChat({ role: 'assistant', content: '⚠️ ' + e.message });
  }
  renderAiChat();
}

route();
