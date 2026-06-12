// ИИ-функции (OpenAI). Ключ хранится ТОЛЬКО в localStorage телефона,
// уходит только напрямую на api.openai.com. В репозитории ключа нет.
const AI = {
  KEY_NAME: 'deutsch-app-openai-key',
  MODEL: 'gpt-4o-mini',

  key() { return localStorage.getItem(this.KEY_NAME) || ''; },
  setKey(k) {
    if (k) localStorage.setItem(this.KEY_NAME, k.trim());
    else localStorage.removeItem(this.KEY_NAME);
  },
  enabled() { return !!this.key(); },

  async chat(messages, jsonMode) {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + this.key(),
      },
      body: JSON.stringify({
        model: this.MODEL,
        messages,
        temperature: 0.4,
        ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
      }),
    });
    if (res.status === 401) throw new Error('Ключ не принят (401). Проверь его в настройках ⚙️');
    if (res.status === 429) throw new Error('Лимит запросов или бюджета исчерпан (429). Загляни в кабинет OpenAI.');
    if (!res.ok) throw new Error('Ошибка API: ' + res.status);
    const data = await res.json();
    return data.choices[0].message.content;
  },

  // Словарная справка для слова из фразы → карточка {de, pl, ru}
  async lookupWord(word, phrase) {
    const sys = `Ты — словарь немецкого языка. Дано слово из фразы. Верни СТРОГО JSON:
{"de":"слово в начальной форме (существительное — с артиклем der/die/das и заглавной буквы, глагол — инфинитив)","pl":"для существительного — множ. число (die …), для глагола — пример спряжения или пометка «отделяемый», иначе пустая строка","ru":"перевод на русский"}
ВАЖНО про отделяемые глаголы: смотри на всю фразу. Если нажатое слово — глагол, чья отделяемая приставка стоит в другом месте фразы, верни ПОЛНЫЙ инфинитив с приставкой: «Mach bitte das Licht aus» + слово «Mach» → de: "ausmachen", pl: "отделяемый: ich mache aus". Если нажата сама приставка (aus, auf, an, ein, mit, zu, ab, fern…) — тоже верни полный глагол: та же фраза + слово «aus» → "ausmachen". Приставку отдельно или глагол без приставки в таких случаях НЕ возвращай.`;
    const raw = await this.chat([
      { role: 'system', content: sys },
      { role: 'user', content: `Слово: ${word}\nФраза: ${phrase}` },
    ], true);
    const d = JSON.parse(raw);
    if (!d.de || !d.ru) throw new Error('Не удалось распознать слово');
    return { de: String(d.de), pl: String(d.pl || ''), ru: String(d.ru) };
  },

  // Проверка письменного задания
  async checkWriting(task, text) {
    const sys = `Ты — доброжелательный преподаватель немецкого языка для русскоязычной студентки Валентины, уровень A1 (учит аккузатив, датив, модальные и отделяемые глаголы, императив). Партнёр у неё немец, цель — экзамен A1 и ПМЖ в Германии.
Проверь её немецкий текст. Ответь СТРОГО в таком формате на русском языке, без markdown:

ИСПРАВЛЕНО:
<исправленный немецкий текст>

РАЗБОР:
<нумерованный список: каждая ошибка — что было, как правильно и КОРОТКОЕ объяснение правила по-русски. Типичные её ошибки: спряжение 1-го лица (пишет "ich tanzen"), падежи, заглавные буквы существительных. Если ошибки нет — похвали конкретно за то, что получилось.>

СОВЕТ:
<одна фраза или конструкция уровня A1, которая сделала бы текст естественнее, с переводом>`;
    return this.chat([
      { role: 'system', content: sys },
      { role: 'user', content: 'Задание: ' + task + '\n\nМой текст:\n' + text },
    ]);
  },

  // Генерация новых упражнений по теме пройденного сета
  async genExercises(topic, samples) {
    const sys = `Ты генерируешь упражнения по немецкой грамматике для русскоязычной студентки уровня A1. Тема: "${topic}".
Вот примеры заданий этой темы (стиль и сложность копируй точно):
${JSON.stringify(samples, null, 1)}
Создай 5 НОВЫХ заданий типа "выбор варианта" по этой же теме: другие слова и ситуации (быт с партнёром, кухня, документы, город), та же грамматика. Объяснения (expl) — по-русски, короткие, с правилом.
ЖЕЛЕЗНЫЕ ПРАВИЛА — перепроверь КАЖДЫЙ ответ перед выдачей, ошибка в артикле недопустима:
- Аккузатив: меняется ТОЛЬКО мужской род (der→den, ein→einen, kein→keinen, mein→meinen). Женский (die/eine), средний (das/ein) и множественное (die) НЕ меняются.
- Датив: муж/ср → dem/einem; жен → der/einer; мн → den + -n у существительного.
- В подсказке <i>(…)</i> ВСЕГДА указывай род существительного через артикль номинатива (der/die/das), чтобы ответ был однозначным.
- Перед выдачей мысленно определи род существительного и только потом выбирай артикль.
Ответь СТРОГО JSON-объектом: {"items":[{"q":"вопрос с ___ и подсказкой в <i>(der/die/das …)</i>","opts":["а","б","в"],"a":индекс_правильного_0_1_или_2,"expl":"объяснение с указанием рода"}]}`;
    const raw = await this.chat([{ role: 'system', content: sys }], true);
    const parsed = JSON.parse(raw);
    const items = (parsed.items || []).filter(it =>
      it && typeof it.q === 'string' && Array.isArray(it.opts) && it.opts.length >= 2 &&
      Number.isInteger(it.a) && it.a >= 0 && it.a < it.opts.length
    ).map(it => ({ type: 'mc', q: it.q, opts: it.opts, a: it.a, expl: it.expl || '', tag: 'ai' }));
    if (!items.length) throw new Error('ИИ вернул некорректные задания — попробуй ещё раз.');
    return items;
  },
};

// Письменные задания (проверяются ИИ)
const WRITING_TASKS = [
  { id: 'w1', title: 'Расскажи о себе', task: 'Напиши 3–4 предложения о себе: имя, откуда ты, возраст, что любишь делать.' },
  { id: 'w2', title: 'Твоё утро', task: 'Опиши своё утро в 3–4 предложениях. Используй отделяемые глаголы: aufstehen, frühstücken, einkaufen.' },
  { id: 'w3', title: 'Ужин вдвоём', task: 'Напиши мини-диалог с партнёром об ужине: что готовите, кто что делает. 4–5 реплик.' },
  { id: 'w4', title: 'Три просьбы', task: 'Напиши партнёру три вежливые просьбы по дому (окно, чай, посудомойка…). Используй императив или Kannst du…?' },
  { id: 'w5', title: 'Твоя квартира', task: 'Опиши свою квартиру: какие комнаты, что где стоит. 4 предложения.' },
  { id: 'w6', title: 'Дорога на работу', task: 'Расскажи, как ты добираешься до офиса: транспорт (mit dem…), время, что делаешь по дороге. 3–4 предложения.' },
  { id: 'w7', title: 'Планы на выходные', task: 'Напиши о планах на выходные с модальными глаголами: was willst/kannst/musst du machen? 3–4 предложения.' },
  { id: 'w8', title: 'Запись в ведомство', task: 'Напиши короткое вежливое сообщение в Ausländerbehörde: представься и попроси Termin. 3 предложения. (Полезно для ПМЖ!)' },
];
