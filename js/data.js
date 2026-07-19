// Контент программы A1. Юниты 1–4 зачтены по placement-тесту (10.06.2026).
// Phase 1: юниты 5–7 с полным контентом. 8–14 — Phase 2.

const UNITS = [
  { id: 'u1', n: 1, title: 'Знакомство: sein, haben, личные местоимения', status: 'passed' },
  { id: 'u2', n: 2, title: 'Презенс: спряжение глаголов', status: 'passed' },
  { id: 'u3', n: 3, title: 'Род и артикли: der, die, das', status: 'passed' },
  { id: 'u4', n: 4, title: 'Множественное число, отрицание, притяжательные', status: 'passed' },
  {
    id: 'u5', n: 5, title: 'Аккузатив: первый падеж', status: 'active',
    lesson: `
<p>В немецком 4 падежа. Хорошая новость: в аккузативе (винительный падеж — «вижу кого? что?») меняется <b>только мужской род</b>. Женский, средний и множественное число выглядят как в номинативе.</p>
<table>
<tr><th></th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th><th>мн.ч.</th></tr>
<tr><td>Номинатив (кто?)</td><td><b>der / ein</b></td><td>die / eine</td><td>das / ein</td><td>die / —</td></tr>
<tr><td>Аккузатив (кого? что?)</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / —</td></tr>
</table>
<p>То же правило для <b class="de">kein</b> и <b class="de">mein/dein</b>: keinen, meinen, deinen — только в мужском роде.</p>
<div class="ex">Ich habe <b>einen</b> Hund. (der Hund — м.р.)<br>Ich habe <b>eine</b> Katze. (die Katze — без изменений)<br>Ich habe <b>ein</b> Auto. (das Auto — без изменений)</div>
<p>Когда нужен аккузатив? После большинства глаголов с прямым дополнением:</p>
<div class="ex"><b>haben, brauchen, kaufen, sehen, suchen, essen, trinken, möchten, kennen, verstehen, lieben</b></div>
<p>И всегда после этих предлогов (выучи как стишок):</p>
<div class="ex"><b>für</b> (для), <b>ohne</b> (без), <b>gegen</b> (против), <b>um</b> (вокруг/в время), <b>durch</b> (через), <b>bis</b> (до)</div>
<p>Личные местоимения в аккузативе:</p>
<table>
<tr><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr>
<tr><td>mich</td><td>dich</td><td><b>ihn</b></td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie/Sie</td></tr>
</table>
<div class="tip">💡 Твоя ошибка из теста: «Ich habe ein Hund» → правильно «Ich habe <b>einen</b> Hund», потому что der Hund — мужской род, а haben требует аккузатив.</div>`,
    sets: [
      { id: 'u5s1', title: 'Артикли в аккузативе', items: [
        { type: 'mc', q: 'Ich habe ___ Hund. <i>(der Hund)</i>', opts: ['ein', 'einen', 'einem'], a: 1, tag: 'akk', expl: 'der Hund — м.р., haben требует аккузатив: ein → einen.' },
        { type: 'mc', q: 'Siehst du ___ Mann dort? <i>(der Mann)</i>', opts: ['der', 'dem', 'den'], a: 2, tag: 'akk', expl: 'sehen + аккузатив, м.р.: der → den.' },
        { type: 'mc', q: 'Ich kaufe ___ Lampe. <i>(die Lampe)</i>', opts: ['eine', 'einen', 'einer'], a: 0, tag: 'akk', expl: 'Женский род в аккузативе не меняется: eine.' },
        { type: 'mc', q: 'Er isst ___ Apfel. <i>(der Apfel)</i>', opts: ['ein', 'einer', 'einen'], a: 2, tag: 'akk', expl: 'essen + аккузатив, м.р.: einen Apfel.' },
        { type: 'mc', q: 'Wir brauchen ___ Auto. <i>(das Auto)</i>', opts: ['ein', 'einen', 'einem'], a: 0, tag: 'akk', expl: 'Средний род в аккузативе не меняется: ein Auto.' },
        { type: 'mc', q: 'Ich suche ___ Schlüssel. <i>(der Schlüssel)</i>', opts: ['der', 'den', 'dem'], a: 1, tag: 'akk', expl: 'suchen + аккузатив, м.р.: den Schlüssel.' },
        { type: 'fill', q: 'Sie trinkt ___ Kaffee. <i>(ein; der Kaffee)</i>', a: ['einen'], tag: 'akk', expl: 'der Kaffee — м.р.: einen Kaffee.' },
        { type: 'fill', q: 'Ich habe ___ Frage. <i>(ein; die Frage)</i>', a: ['eine'], tag: 'akk', expl: 'die Frage — ж.р., форма не меняется: eine.' },
      ]},
      { id: 'u5s2', title: 'kein и mein в аккузативе', items: [
        { type: 'mc', q: 'Ich habe ___ Bruder. <i>(der Bruder)</i>', opts: ['kein', 'keine', 'keinen'], a: 2, tag: 'akk', expl: 'м.р. в аккузативе: kein → keinen.' },
        { type: 'mc', q: 'Er hat ___ Zeit. <i>(die Zeit)</i>', opts: ['keinen', 'keine', 'kein'], a: 1, tag: 'akk', expl: 'die Zeit — ж.р.: keine. Это ты уже знаешь из теста ✓' },
        { type: 'fill', q: 'Ich sehe ___ Vater oft. <i>(mein; der Vater)</i>', a: ['meinen'], tag: 'akk', expl: 'sehen + аккузатив, м.р.: meinen Vater.' },
        { type: 'mc', q: 'Kennst du ___ Schwester? <i>(meine)</i>', opts: ['meine', 'meinen', 'meiner'], a: 0, tag: 'akk', expl: 'die Schwester — ж.р., без изменений: meine.' },
        { type: 'mc', q: 'Wir haben ___ Kinder. <i>(мн.ч.)</i>', opts: ['keinen', 'kein', 'keine'], a: 2, tag: 'akk', expl: 'Множественное число в аккузативе не меняется: keine Kinder.' },
        { type: 'fill', q: 'Ich verstehe ___ Lehrer nicht. <i>(der; der Lehrer)</i>', a: ['den'], tag: 'akk', expl: 'verstehen + аккузатив, м.р.: den Lehrer.' },
        { type: 'mc', q: 'Hast du ___ Handy? <i>(ein; das Handy)</i>', opts: ['einen', 'ein', 'einem'], a: 1, tag: 'akk', expl: 'das Handy — ср.р., без изменений: ein.' },
        { type: 'fill', q: 'Sie hat ___ Computer. <i>(kein; der Computer)</i>', a: ['keinen'], tag: 'akk', expl: 'der Computer — м.р.: keinen.' },
      ]},
      { id: 'u5s3', title: 'Предлоги с аккузативом и местоимения', items: [
        { type: 'mc', q: 'Das Geschenk ist für ___ Vater. <i>(der Vater)</i>', opts: ['der', 'den', 'dem'], a: 1, tag: 'akk-prep', expl: 'für всегда + аккузатив: für den Vater.' },
        { type: 'mc', q: 'Ohne ___ Schlüssel komme ich nicht rein. <i>(der)</i>', opts: ['den', 'dem', 'der'], a: 0, tag: 'akk-prep', expl: 'ohne + аккузатив: ohne den Schlüssel.' },
        { type: 'mc', q: 'Wir gehen durch ___ Park. <i>(der Park)</i>', opts: ['dem', 'der', 'den'], a: 2, tag: 'akk-prep', expl: 'durch + аккузатив: durch den Park.' },
        { type: 'mc', q: 'Das ist für ___. <i>(я)</i>', opts: ['ich', 'mich', 'mir'], a: 1, tag: 'akk-pron', expl: 'für + аккузатив: ich → mich.' },
        { type: 'mc', q: 'Ich gehe ohne ___. <i>(ты)</i>', opts: ['du', 'dir', 'dich'], a: 2, tag: 'akk-pron', expl: 'ohne + аккузатив: du → dich.' },
        { type: 'mc', q: 'Kennst du Peter? — Ja, ich kenne ___.', opts: ['er', 'ihn', 'ihm'], a: 1, tag: 'akk-pron', expl: 'kennen + аккузатив: er → ihn.' },
        { type: 'mc', q: 'Wo ist die Lampe? Ich sehe ___ nicht.', opts: ['sie', 'ihr', 'es'], a: 0, tag: 'akk-pron', expl: 'die Lampe → sie (ж.р. в аккузативе не меняется).' },
        { type: 'order', words: ['Ich', 'kaufe', 'einen', 'Kuchen', 'für', 'dich'], tag: 'akk', expl: 'Глагол на 2-м месте; einen Kuchen (м.р., аккузатив); für + dich.' },
      ]},
    ],
  },
  {
    id: 'u6', n: 6, title: 'Модальные и отделяемые глаголы', status: 'active',
    lesson: `
<p>Модальные глаголы выражают отношение к действию: мочь, хотеть, быть должным. Спрягаются нестандартно — в <b>ich</b> и <b>er/sie/es</b> формы одинаковые и без окончания:</p>
<table>
<tr><th></th><th>können<br>(мочь)</th><th>müssen<br>(быть должным)</th><th>wollen<br>(хотеть)</th><th>möchten<br>(хотел бы)</th><th>dürfen<br>(иметь разрешение)</th></tr>
<tr><td>ich</td><td><b>kann</b></td><td><b>muss</b></td><td><b>will</b></td><td>möchte</td><td><b>darf</b></td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>möchtest</td><td>darfst</td></tr>
<tr><td>er/sie/es</td><td><b>kann</b></td><td><b>muss</b></td><td><b>will</b></td><td>möchte</td><td><b>darf</b></td></tr>
<tr><td>wir, sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>möchtet</td><td>dürft</td></tr>
</table>
<p>Главное правило — <b>рамочная конструкция (Satzklammer)</b>: модальный глагол на 2-м месте, а смысловой глагол — в инфинитиве <b>в самом конце</b> предложения:</p>
<div class="ex">Ich <b>kann</b> heute nicht <b>kommen</b>.<br>Wir <b>müssen</b> morgen früh <b>aufstehen</b>.<br><b>Kannst</b> du mir bitte <b>helfen</b>?</div>
<p><b>Отделяемые глаголы</b> (твой вопрос Q9 из теста). У многих глаголов есть приставка, которая в презенсе отрывается и уходит в конец предложения:</p>
<div class="ex"><b>auf</b>stehen → Ich <b>stehe</b> um 7 Uhr <b>auf</b>. (встаю)<br><b>an</b>rufen → Er <b>ruft</b> mich morgen <b>an</b>. (звонит)<br><b>ein</b>kaufen → Wir <b>kaufen</b> im Supermarkt <b>ein</b>. (делаем покупки)<br><b>fern</b>sehen → Sie <b>sieht</b> abends <b>fern</b>. (смотрит телевизор)<br><b>mit</b>kommen → <b>Kommst</b> du <b>mit</b>? (идёшь с нами?)<br><b>an</b>fangen → Der Film <b>fängt</b> um 20 Uhr <b>an</b>. (начинается)</div>
<p>А с модальным глаголом приставка «приклеивается» обратно, потому что глагол стоит в инфинитиве:</p>
<div class="ex">Ich muss früh <b>aufstehen</b>. (не «stehe ... auf»)</div>
<div class="tip">💡 Отделяемые приставки: ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, zu-, fern-. Они всегда под ударением: <b>AUF</b>stehen.</div>`,
    sets: [
      { id: 'u6s1', title: 'Спряжение модальных', items: [
        { type: 'fill', q: 'Ich ___ gut kochen. <i>(können)</i>', a: ['kann'], tag: 'modal', expl: 'ich kann — без окончания -e.' },
        { type: 'fill', q: '___ du mir helfen? <i>(können)</i>', a: ['kannst'], tag: 'modal', expl: 'du kannst.' },
        { type: 'fill', q: 'Er ___ heute arbeiten. <i>(müssen)</i>', a: ['muss'], tag: 'modal', expl: 'er muss — как ich muss, без окончания.' },
        { type: 'fill', q: 'Wir ___ nach Berlin fahren. <i>(wollen)</i>', a: ['wollen'], tag: 'modal', expl: 'wir wollen — как инфинитив.' },
        { type: 'fill', q: 'Ich ___ einen Kaffee, bitte. <i>(möchten)</i>', a: ['möchte', 'moechte'], tag: 'modal', expl: 'ich möchte — вежливое «хотел(а) бы».' },
        { type: 'mc', q: 'Hier ___ man nicht rauchen.', opts: ['darf', 'darfst', 'dürfen'], a: 0, tag: 'modal', expl: 'man = 3-е лицо ед.ч.: man darf. dürfen — про разрешение.' },
        { type: 'fill', q: 'Ihr ___ jetzt gehen. <i>(können)</i>', a: ['könnt', 'koennt'], tag: 'modal', expl: 'ihr könnt.' },
        { type: 'mc', q: '«Я должна работать» — это…', opts: ['Ich will arbeiten', 'Ich muss arbeiten', 'Ich darf arbeiten'], a: 1, tag: 'modal', expl: 'müssen = долженствование; wollen = хотеть; dürfen = иметь разрешение.' },
      ]},
      { id: 'u6s2', title: 'Рамочная конструкция', items: [
        { type: 'order', words: ['Ich', 'kann', 'heute', 'nicht', 'kommen'], tag: 'satzklammer', expl: 'Модальный на 2-м месте, инфинитив в конце: Ich kann heute nicht kommen.' },
        { type: 'order', words: ['Wir', 'müssen', 'morgen', 'früh', 'aufstehen'], tag: 'satzklammer', expl: 'aufstehen с модальным не разделяется — стоит в конце целиком.' },
        { type: 'order', words: ['Kannst', 'du', 'mir', 'bitte', 'helfen'], tag: 'satzklammer', expl: 'В вопросе без вопросительного слова глагол на 1-м месте: Kannst du mir bitte helfen?' },
        { type: 'order', words: ['Er', 'möchte', 'ein', 'Bier', 'trinken'], tag: 'satzklammer', expl: 'Er möchte ein Bier trinken — инфинитив в конце.' },
        { type: 'mc', q: 'Выбери правильное предложение:', opts: ['Ich muss aufstehen früh.', 'Ich muss früh aufstehen.', 'Ich aufstehen muss früh.'], a: 1, tag: 'satzklammer', expl: 'Инфинитив строго в конце: Ich muss früh aufstehen.' },
        { type: 'order', words: ['Sie', 'will', 'Deutsch', 'lernen'], tag: 'satzklammer', expl: 'Sie will Deutsch lernen.' },
        { type: 'mc', q: 'Wann ___ wir uns treffen?', opts: ['können', 'kann', 'könnt'], a: 0, tag: 'modal', expl: 'wir können.' },
        { type: 'order', words: ['Hier', 'darf', 'man', 'nicht', 'parken'], tag: 'satzklammer', expl: 'Hier darf man nicht parken — на 1-м месте может стоять не подлежащее, тогда оно идёт после глагола.' },
      ]},
      { id: 'u6s3', title: 'Отделяемые глаголы', items: [
        { type: 'fill', q: 'Ich ___ um 7 Uhr ___. <i>(aufstehen — впиши обе части через пробел)</i>', a: ['stehe auf'], tag: 'sep', expl: 'Приставка auf уходит в конец: Ich stehe um 7 Uhr auf. Это был твой вопрос Q9!' },
        { type: 'mc', q: 'Er ___ mich jeden Tag ___. <i>(anrufen)</i>', opts: ['ruft … an', 'anruft … —', 'an … ruft'], a: 0, tag: 'sep', expl: 'anrufen: Er ruft mich an.' },
        { type: 'order', words: ['Wir', 'kaufen', 'am', 'Samstag', 'ein'], tag: 'sep', expl: 'einkaufen: Wir kaufen am Samstag ein.' },
        { type: 'fill', q: 'Der Film ___ um 20 Uhr ___. <i>(anfangen; fängt — с умлаутом)</i>', a: ['fängt an', 'faengt an'], tag: 'sep', expl: 'anfangen — сильный глагол: er fängt … an.' },
        { type: 'order', words: ['Sie', 'sieht', 'abends', 'gern', 'fern'], tag: 'sep', expl: 'fernsehen: Sie sieht abends gern fern.' },
        { type: 'mc', q: '___ du heute Abend ___? <i>(mitkommen)</i>', opts: ['Kommst … mit', 'Mitkommst … —', 'Kommst … mitkommen'], a: 0, tag: 'sep', expl: 'Kommst du mit? — приставка в конце.' },
        { type: 'mc', q: 'Ich muss morgen früh ___.', opts: ['stehe auf', 'aufstehen', 'auf stehen'], a: 1, tag: 'sep', expl: 'С модальным глагол стоит в инфинитиве целиком: aufstehen.' },
        { type: 'fill', q: 'Wann ___ der Kurs ___? <i>(anfangen)</i>', a: ['fängt an', 'faengt an'], tag: 'sep', expl: 'Wann fängt der Kurs an?' },
      ]},
    ],
  },
  {
    id: 'u7', n: 7, title: 'Датив: второй падеж', status: 'active',
    lesson: `
<p>Датив отвечает на вопрос «кому? чему?» — и тут, в отличие от аккузатива, меняются <b>все</b> рода:</p>
<table>
<tr><th></th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th><th>мн.ч.</th></tr>
<tr><td>Номинатив</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>Аккузатив</td><td>den / einen</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>Датив</td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den + -n</b></td></tr>
</table>
<div class="ex">мн.ч.: die Kinder → mit den Kinder<b>n</b> (к существительному добавляется -n)</div>
<p>Есть глаголы, которые <b>всегда</b> требуют датив — их надо выучить списком:</p>
<div class="ex"><b>helfen</b> (помогать), <b>danken</b> (благодарить), <b>gefallen</b> (нравиться), <b>gehören</b> (принадлежать), <b>schmecken</b> (быть вкусным), <b>antworten</b> (отвечать), <b>gratulieren</b> (поздравлять)</div>
<div class="tip">💡 Твоя ошибка Q13: «Ich helfe den Mann» → правильно «Ich helfe <b>dem</b> Mann». helfen — дативный глагол, по-русски тоже «помогаю кому? — мужчине», дательный падеж. Часто русская логика тут помогает!</div>
<p>Предлоги, после которых <b>всегда</b> датив:</p>
<div class="ex"><b>mit</b> (с), <b>nach</b> (после/в город), <b>aus</b> (из), <b>zu</b> (к), <b>von</b> (от), <b>bei</b> (у/при), <b>seit</b> (с момента)</div>
<p>Частые сокращения: zu + dem = <b>zum</b>, zu + der = <b>zur</b>, bei + dem = <b>beim</b>, von + dem = <b>vom</b>.</p>
<p>Личные местоимения в дативе:</p>
<table>
<tr><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr>
<tr><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen/Ihnen</td></tr>
</table>
<div class="ex">Kannst du <b>mir</b> helfen? — Ты можешь мне помочь?<br>Das Buch gehört <b>ihr</b>. — Книга принадлежит ей.</div>`,
    sets: [
      { id: 'u7s1', title: 'Дативные глаголы', items: [
        { type: 'mc', q: 'Ich helfe ___ Mann. <i>(der Mann)</i>', opts: ['den', 'dem', 'der'], a: 1, tag: 'dat', expl: 'helfen + датив: dem Mann. Твоя ошибка из теста — теперь не повторится!' },
        { type: 'mc', q: 'Ich danke ___ Frau. <i>(die Frau)</i>', opts: ['die', 'den', 'der'], a: 2, tag: 'dat', expl: 'danken + датив, ж.р.: die → der.' },
        { type: 'mc', q: 'Das Auto gehört ___ Kind. <i>(das Kind)</i>', opts: ['das', 'dem', 'den'], a: 1, tag: 'dat', expl: 'gehören + датив, ср.р.: dem Kind.' },
        { type: 'fill', q: 'Die Pizza schmeckt ___ Kindern. <i>(die, мн.ч.)</i>', a: ['den'], tag: 'dat', expl: 'Мн.ч. в дативе: den Kindern (+ -n к существительному).' },
        { type: 'mc', q: 'Der Film gefällt ___ Lehrer. <i>(der Lehrer)</i>', opts: ['dem', 'den', 'der'], a: 0, tag: 'dat', expl: 'gefallen + датив: dem Lehrer.' },
        { type: 'mc', q: 'Ich antworte ___ Lehrerin. <i>(die)</i>', opts: ['die', 'der', 'den'], a: 1, tag: 'dat', expl: 'antworten + датив, ж.р.: der Lehrerin.' },
        { type: 'fill', q: 'Wir gratulieren ___ Vater. <i>(der; unser → ?)</i>', a: ['unserem', 'dem'], tag: 'dat', expl: 'gratulieren + датив, м.р.: dem/unserem Vater.' },
        { type: 'mc', q: 'Какой глагол НЕ требует датив?', opts: ['helfen', 'sehen', 'danken'], a: 1, tag: 'dat', expl: 'sehen — обычный аккузативный глагол: Ich sehe den Mann.' },
      ]},
      { id: 'u7s2', title: 'Предлоги с дативом', items: [
        { type: 'mc', q: 'Ich fahre mit ___ Bus. <i>(der Bus)</i>', opts: ['den', 'dem', 'der'], a: 1, tag: 'dat-prep', expl: 'mit + датив: mit dem Bus. Это ты угадала в тесте — теперь знаешь почему.' },
        { type: 'mc', q: 'Sie kommt aus ___ Schweiz. <i>(die Schweiz)</i>', opts: ['die', 'der', 'dem'], a: 1, tag: 'dat-prep', expl: 'aus + датив, ж.р.: aus der Schweiz.' },
        { type: 'mc', q: 'Nach ___ Arbeit gehe ich nach Hause. <i>(die Arbeit)</i>', opts: ['der', 'die', 'dem'], a: 0, tag: 'dat-prep', expl: 'nach + датив: nach der Arbeit.' },
        { type: 'fill', q: 'Ich gehe ___ Arzt. <i>(zu + dem = ?)</i>', a: ['zum'], tag: 'dat-prep', expl: 'zu + dem = zum: Ich gehe zum Arzt.' },
        { type: 'fill', q: 'Er wohnt ___ seinen Eltern. <i>(у)</i>', a: ['bei'], tag: 'dat-prep', expl: 'bei + датив: bei seinen Eltern.' },
        { type: 'mc', q: 'Ich lerne Deutsch seit ___ Jahr. <i>(das Jahr)</i>', opts: ['ein', 'einen', 'einem'], a: 2, tag: 'dat-prep', expl: 'seit + датив, ср.р.: seit einem Jahr.' },
        { type: 'mc', q: 'Das ist ein Geschenk von ___ Oma. <i>(die Oma)</i>', opts: ['der', 'die', 'dem'], a: 0, tag: 'dat-prep', expl: 'von + датив, ж.р.: von der Oma.' },
        { type: 'order', words: ['Ich', 'fahre', 'mit', 'dem', 'Zug', 'nach', 'Berlin'], tag: 'dat-prep', expl: 'mit dem Zug (датив), nach Berlin (города — nach без артикля).' },
      ]},
      { id: 'u7s3', title: 'Датив или аккузатив?', items: [
        { type: 'mc', q: 'Ich sehe ___ Mann. / Ich helfe ___ Mann.', opts: ['den / dem', 'dem / den', 'den / den'], a: 0, tag: 'dat-vs-akk', expl: 'sehen + Akk (den), helfen + Dat (dem). Сравнивай глаголы!' },
        { type: 'mc', q: 'Kannst du ___ helfen? <i>(я)</i>', opts: ['mich', 'mir', 'ich'], a: 1, tag: 'dat-pron', expl: 'helfen + датив: mir.' },
        { type: 'mc', q: 'Ich liebe ___. <i>(ты)</i>', opts: ['dir', 'du', 'dich'], a: 2, tag: 'dat-vs-akk', expl: 'lieben + аккузатив: dich.' },
        { type: 'mc', q: 'Das Buch gehört ___. <i>(она)</i>', opts: ['sie', 'ihr', 'ihn'], a: 1, tag: 'dat-pron', expl: 'gehören + датив: ihr.' },
        { type: 'mc', q: 'Wie geht es ___? <i>(Вы)</i>', opts: ['Sie', 'Ihren', 'Ihnen'], a: 2, tag: 'dat-pron', expl: 'es geht + датив: Wie geht es Ihnen?' },
        { type: 'mc', q: 'Ich kaufe ___ Kuchen für ___ Mutter. <i>(ein / die)</i>', opts: ['einen / die', 'einen / der', 'einem / die'], a: 0, tag: 'dat-vs-akk', expl: 'kaufen + Akk (einen Kuchen); für + Akk (für die Mutter). für — всегда аккузатив!' },
        { type: 'mc', q: 'Der Kaffee schmeckt ___ gut. <i>(он = мой папа)</i>', opts: ['ihn', 'ihm', 'er'], a: 1, tag: 'dat-pron', expl: 'schmecken + датив: ihm.' },
        { type: 'order', words: ['Ich', 'danke', 'dir', 'für', 'das', 'Geschenk'], tag: 'dat-vs-akk', expl: 'danken + Dat (dir), für + Akk (das Geschenk).' },
      ]},
    ],
  },
  {
    id: 'u8', n: 8, title: 'Perfekt: прошедшее время', status: 'active',
    lesson: `
<p>Perfekt — главное прошедшее время разговорного немецкого. «Я поела», «мы ходили в кино», «он позвонил» — всё это Perfekt. Формула:</p>
<div class="ex"><b>haben/sein</b> (на 2-м месте) + … + <b>Partizip II</b> (в самом конце)</div>
<div class="ex">Ich <b>habe</b> gestern Pizza <b>gegessen</b>.<br>Er <b>ist</b> nach Berlin <b>gefahren</b>.</div>
<p>Знакомая рамочная конструкция из юнита 6 — только вместо модального глагола вспомогательный.</p>
<p><b>Как строится Partizip II:</b></p>
<table>
<tr><th>Тип</th><th>Схема</th><th>Примеры</th></tr>
<tr><td>Слабые</td><td>ge- + основа + <b>-t</b></td><td>machen → <b>gemacht</b>, kaufen → <b>gekauft</b>, lernen → <b>gelernt</b>, arbeiten → <b>gearbeitet</b></td></tr>
<tr><td>Сильные</td><td>ge- + основа + <b>-en</b> (часто меняется гласная)</td><td>essen → <b>gegessen</b>, trinken → <b>getrunken</b>, schreiben → <b>geschrieben</b>, sprechen → <b>gesprochen</b>, nehmen → <b>genommen</b></td></tr>
<tr><td>Отделяемые</td><td>приставка + <b>ge</b> + …</td><td>einkaufen → <b>eingekauft</b>, anrufen → <b>angerufen</b>, aufstehen → <b>aufgestanden</b></td></tr>
<tr><td>Без ge-</td><td>на -ieren и с be-/ver-/er-</td><td>telefonieren → <b>telefoniert</b>, passieren → <b>passiert</b>, bezahlen → <b>bezahlt</b>, verstehen → <b>verstanden</b></td></tr>
</table>
<p><b>haben или sein?</b> Почти все глаголы — с haben. <b>sein</b> берут только:</p>
<div class="ex">1. Движение из точки А в точку Б: <b>gehen, fahren, kommen, fliegen, laufen</b> → Er ist gefahren.<br>2. Смена состояния: <b>aufstehen, einschlafen</b> → Sie ist um 7 aufgestanden.<br>3. Исключения-запоминалки: <b>bleiben</b> (ist geblieben), <b>sein</b> (ist gewesen), <b>passieren</b> (ist passiert).</div>
<div class="tip">💡 Это был твой вопрос Q11–Q12 из placement-теста: «Ich <b>habe</b> Pizza <b>gegessen</b>» (haben — еда не движение), но «Er <b>ist</b> nach Berlin <b>gefahren</b>» (sein — движение). Проверяй вопросом: «это перемещение/смена состояния?»</div>`,
    sets: [
      { id: 'u8s1', title: 'Partizip II', items: [
        { type: 'fill', q: 'machen → Ich habe das schon ___. <i>(сделать)</i>', a: ['gemacht'], tag: 'perfekt', expl: 'Слабый глагол: ge- + mach + -t = gemacht.' },
        { type: 'fill', q: 'kaufen → Wir haben Brot ___. <i>(купить)</i>', a: ['gekauft'], tag: 'perfekt', expl: 'Слабый: gekauft.' },
        { type: 'mc', q: 'essen → Ich habe Pizza ___.', opts: ['geesst', 'gegessen', 'geessen'], a: 1, tag: 'perfekt', expl: 'Сильный глагол: gegessen (с двойным g!).' },
        { type: 'fill', q: 'trinken → Er hat Kaffee ___. <i>(пить)</i>', a: ['getrunken'], tag: 'perfekt', expl: 'Сильный, i→u: getrunken.' },
        { type: 'fill', q: 'anrufen → Ich habe dich gestern ___. <i>(позвонить)</i>', a: ['angerufen'], tag: 'perfekt', expl: 'Отделяемый: ge уходит внутрь — an-ge-rufen.' },
        { type: 'mc', q: 'telefonieren → Sie hat lange ___.', opts: ['getelefoniert', 'telefoniert', 'getelefonieren'], a: 1, tag: 'perfekt', expl: 'Глаголы на -ieren — БЕЗ ge-: telefoniert.' },
        { type: 'mc', q: 'bezahlen → Wer hat ___?', opts: ['gebezahlt', 'bezahlen', 'bezahlt'], a: 2, tag: 'perfekt', expl: 'Приставка be- не берёт ge-: bezahlt.' },
        { type: 'fill', q: 'schreiben → Ich habe eine E-Mail ___. <i>(написать)</i>', a: ['geschrieben'], tag: 'perfekt', expl: 'Сильный, ei→ie: geschrieben.' },
      ]},
      { id: 'u8s2', title: 'haben или sein?', items: [
        { type: 'mc', q: 'Ich ___ gestern Pizza gegessen.', opts: ['habe', 'bin', 'hat'], a: 0, tag: 'perfekt-aux', expl: 'essen — не движение: habe gegessen. Твой Q11 из теста!' },
        { type: 'mc', q: 'Er ___ nach Berlin gefahren.', opts: ['hat', 'ist', 'habe'], a: 1, tag: 'perfekt-aux', expl: 'fahren — движение А→Б: ist gefahren. Твой Q12!' },
        { type: 'mc', q: 'Wir ___ zu Hause geblieben.', opts: ['haben', 'sind', 'seid'], a: 1, tag: 'perfekt-aux', expl: 'bleiben — исключение, всегда с sein: sind geblieben.' },
        { type: 'mc', q: 'Sie ___ um 7 Uhr aufgestanden.', opts: ['hat', 'ist', 'haben'], a: 1, tag: 'perfekt-aux', expl: 'aufstehen — смена состояния: ist aufgestanden.' },
        { type: 'mc', q: 'Ich ___ sehr gut geschlafen.', opts: ['bin', 'habe', 'ist'], a: 1, tag: 'perfekt-aux', expl: 'schlafen — не движение и не смена состояния: habe geschlafen.' },
        { type: 'mc', q: '___ du schon gefrühstückt?', opts: ['Bist', 'Hast', 'Haben'], a: 1, tag: 'perfekt-aux', expl: 'frühstücken + haben: Hast du gefrühstückt?' },
        { type: 'mc', q: 'Wann ___ ihr nach Hause gekommen?', opts: ['habt', 'seid', 'sind'], a: 1, tag: 'perfekt-aux', expl: 'kommen — движение: seid gekommen.' },
        { type: 'mc', q: 'Was ___ passiert?', opts: ['hat', 'ist', 'habt'], a: 1, tag: 'perfekt-aux', expl: 'passieren — всегда с sein: Was ist passiert?' },
      ]},
      { id: 'u8s3', title: 'Предложения в Perfekt', items: [
        { type: 'order', words: ['Ich', 'habe', 'gestern', 'Pizza', 'gegessen'], tag: 'perfekt', expl: 'haben на 2-м месте, Partizip II в конце.' },
        { type: 'order', words: ['Er', 'ist', 'um', 'acht', 'aufgestanden'], tag: 'perfekt', expl: 'aufstehen + sein: Er ist um acht aufgestanden.' },
        { type: 'order', words: ['Wir', 'haben', 'einen', 'Film', 'gesehen'], tag: 'perfekt', expl: 'sehen + haben; einen Film — аккузатив м.р.' },
        { type: 'order', words: ['Hast', 'du', 'schon', 'eingekauft'], tag: 'perfekt', expl: 'Вопрос: вспомогательный на 1-м месте, Partizip в конце.' },
        { type: 'mc', q: '«Я позвонила маме» — это…', opts: ['Ich habe meine Mutter angerufen.', 'Ich bin meine Mutter angerufen.', 'Ich habe meine Mutter anrufen.'], a: 0, tag: 'perfekt', expl: 'anrufen + haben (+ Akk!): habe … angerufen.' },
        { type: 'order', words: ['Sie', 'hat', 'den', 'Brief', 'geschrieben'], tag: 'perfekt', expl: 'schreiben + haben; den Brief — аккузатив.' },
        { type: 'order', words: ['Wir', 'sind', 'am', 'Samstag', 'ins', 'Kino', 'gegangen'], tag: 'perfekt', expl: 'gehen + sein: sind … gegangen; ins Kino = in das (движение → аккузатив).' },
        { type: 'mc', q: '«Что случилось?» — это…', opts: ['Was hat passiert?', 'Was ist passiert?', 'Was ist passieren?'], a: 1, tag: 'perfekt', expl: 'passieren — с sein и без ge-: Was ist passiert?' },
      ]},
    ],
  },
  { id: 'u9', n: 9, title: 'Wechselpräpositionen: куда vs где', status: 'planned' },
  { id: 'u10', n: 10, title: 'Порядок слов и придаточные (weil, dass)', status: 'planned' },
  { id: 'u11', n: 11, title: 'Präteritum: war, hatte, модальные', status: 'planned' },
  {
    id: 'u12', n: 12, title: 'Императив и бытовые просьбы 🏠', status: 'active',
    lesson: `
<p>Этот юнит открыт вне очереди — для жизни с партнёром-немцем. «Открой окно», «принеси чай», «помоги мне» — всё это <b>императив</b> (повелительное наклонение).</p>
<p>Форма на «ты» строится просто: берёшь форму <b>du</b> и убираешь <b>-st</b> и само du:</p>
<table>
<tr><th>Инфинитив</th><th>du-форма</th><th>Императив</th></tr>
<tr><td>machen</td><td>du machst</td><td><b>Mach!</b> (сделай)</td></tr>
<tr><td>bringen</td><td>du bringst</td><td><b>Bring!</b> (принеси)</td></tr>
<tr><td>kommen</td><td>du kommst</td><td><b>Komm!</b> (иди сюда)</td></tr>
<tr><td>geben</td><td>du gibst</td><td><b>Gib!</b> (дай — e→i сохраняется)</td></tr>
<tr><td>fahren</td><td>du fährst</td><td><b>Fahr!</b> (умлаут уходит!)</td></tr>
<tr><td>sein</td><td>du bist</td><td><b>Sei!</b> (будь — исключение)</td></tr>
</table>
<p>Отделяемая приставка, как всегда, уходит в конец:</p>
<div class="ex"><b>Mach</b> bitte das Fenster <b>auf</b>! — Открой, пожалуйста, окно!<br><b>Mach</b> das Licht <b>aus</b>! — Выключи свет!<br><b>Räum</b> bitte die Küche <b>auf</b>! — Прибери, пожалуйста, кухню!</div>
<p>Но звучит императив довольно прямо. Чаще немцы (и ты с партнёром) используют <b>вопрос-просьбу</b>:</p>
<div class="ex"><b>Kannst du</b> bitte das Fenster aufmachen? — Можешь открыть окно?<br><b>Bringst du</b> mir einen Tee? — Принесёшь мне чай?<br><b>Könntest du</b> mir helfen? — Ты не мог бы мне помочь? (ещё вежливее — это hätte/könnte из твоего Q20!)</div>
<p>И главные бытовые вопросы:</p>
<div class="ex"><b>Was willst du heute Abend schauen?</b> — Что хочешь сегодня посмотреть?<br><b>Was gibt's zum Abendessen?</b> — Что на ужин?<br><b>Wollen wir …?</b> — Давай …? (Wollen wir kochen? Wollen wir spazieren gehen?)</div>
<div class="tip">💡 bitte можно ставить почти куда угодно: Mach bitte … / Bitte mach … / Mach das Fenster auf, bitte. Слово «Schatz» (сокровище) — самое частое обращение между партнёрами.</div>`,
    sets: [
      { id: 'u12s1', title: 'Форма императива', items: [
        { type: 'fill', q: 'machen → du machst → ___ das bitte! <i>(сделай)</i>', a: ['mach'], tag: 'imp', expl: 'Убираем -st и du: Mach!' },
        { type: 'fill', q: 'bringen → ___ mir bitte einen Tee! <i>(принеси)</i>', a: ['bring'], tag: 'imp', expl: 'du bringst → Bring!' },
        { type: 'fill', q: 'kommen → ___ bitte her! <i>(иди сюда)</i>', a: ['komm'], tag: 'imp', expl: 'du kommst → Komm her!' },
        { type: 'mc', q: 'geben → «Дай мне, пожалуйста, соль»:', opts: ['Geb mir bitte das Salz!', 'Gib mir bitte das Salz!', 'Gibst mir bitte das Salz!'], a: 1, tag: 'imp', expl: 'Сильный глагол e→i сохраняется в императиве: du gibst → Gib!' },
        { type: 'mc', q: 'fahren → «Езжай медленнее»:', opts: ['Fähr langsamer!', 'Fahr langsamer!', 'Fahrst langsamer!'], a: 1, tag: 'imp', expl: 'Умлаут в императиве уходит: du fährst → Fahr!' },
        { type: 'fill', q: 'sein → ___ bitte vorsichtig! <i>(будь осторожен)</i>', a: ['sei'], tag: 'imp', expl: 'Исключение: Sei vorsichtig!' },
        { type: 'mc', q: 'helfen → «Помоги мне»:', opts: ['Helf mir!', 'Hilfst mir!', 'Hilf mir!'], a: 2, tag: 'imp', expl: 'e→i сохраняется: du hilfst → Hilf mir!' },
        { type: 'fill', q: 'warten → ___ kurz! <i>(подожди; основа на -t)</i>', a: ['warte'], tag: 'imp', expl: 'Основа на -t получает -e: Warte!' },
      ]},
      { id: 'u12s2', title: 'Бытовые просьбы', items: [
        { type: 'order', words: ['Mach', 'bitte', 'das', 'Fenster', 'auf'], tag: 'imp-sep', expl: 'aufmachen — отделяемый: Mach … auf! Приставка в конце.' },
        { type: 'order', words: ['Bring', 'mir', 'bitte', 'einen', 'Tee'], tag: 'imp', expl: 'Bring mir (датив!) einen Tee (аккузатив м.р.).' },
        { type: 'order', words: ['Mach', 'das', 'Licht', 'aus'], tag: 'imp-sep', expl: 'ausmachen = выключать: Mach das Licht aus!' },
        { type: 'mc', q: '«Можешь открыть окно?» — вежливый вариант:', opts: ['Kannst du bitte das Fenster aufmachen?', 'Kannst du bitte das Fenster machst auf?', 'Aufmachen du das Fenster bitte?'], a: 0, tag: 'imp-sep', expl: 'С kannst глагол в инфинитиве целиком в конце: aufmachen.' },
        { type: 'order', words: ['Kannst', 'du', 'den', 'Tisch', 'decken'], tag: 'imp', expl: 'den Tisch decken — накрывать на стол.' },
        { type: 'mc', q: '«Сделай музыку потише»:', opts: ['Mach die Musik leiser!', 'Machst die Musik leiser!', 'Mach leiser die Musik!'], a: 0, tag: 'imp', expl: 'Mach die Musik leiser! (leiser = тише, сравн. степень как älter).' },
        { type: 'fill', q: '___ du mir einen Kaffee? <i>(принесёшь — bringen)</i>', a: ['bringst'], tag: 'imp', expl: 'Просьба-вопрос: Bringst du mir einen Kaffee?' },
        { type: 'order', words: ['Räum', 'bitte', 'die', 'Spülmaschine', 'aus'], tag: 'imp-sep', expl: 'ausräumen — разгружать: Räum die Spülmaschine aus! (посудомойка)' },
      ]},
      { id: 'u12s3', title: 'Вечер вдвоём: диалоги', items: [
        { type: 'mc', q: '«Что хочешь сегодня посмотреть?»', opts: ['Was willst du heute Abend schauen?', 'Was du willst heute Abend schauen?', 'Was schaust du wollen heute Abend?'], a: 0, tag: 'alltag', expl: 'Вопросительное слово + глагол на 2-м месте + инфинитив в конце.' },
        { type: 'mc', q: '«Что на ужин?»', opts: ['Was gibt es zum Abendessen?', 'Was ist zum Abendessen geben?', 'Was zum Abendessen?'], a: 0, tag: 'alltag', expl: 'Es gibt + Akk — устойчивый оборот: Was gibt’s zum Abendessen?' },
        { type: 'mc', q: '«Давай готовить вместе!»', opts: ['Wollen wir zusammen kochen?', 'Wir wollen kochen zusammen?', 'Kochen wir wollen zusammen?'], a: 0, tag: 'alltag', expl: 'Wollen wir …? = «давай …?» — очень частая конструкция.' },
        { type: 'order', words: ['Was', 'möchtest', 'du', 'essen'], tag: 'alltag', expl: 'Was möchtest du essen? — Что бы ты хотел(а) поесть?' },
        { type: 'mc', q: 'Партнёр: «Schmeckt es dir?» Ты (вкусно!):', opts: ['Ja, es schmeckt mir sehr gut!', 'Ja, ich schmecke sehr gut!', 'Ja, es schmeckt mich!'], a: 0, tag: 'alltag', expl: 'schmecken + датив: es schmeckt MIR. «Ich schmecke gut» = «я вкусная» 😄' },
        { type: 'mc', q: '«Мне холодно, закрой пожалуйста окно»:', opts: ['Mir ist kalt — mach bitte das Fenster zu!', 'Ich bin kalt — mach bitte das Fenster zu!', 'Mir ist kalt — mach bitte zu das Fenster!'], a: 0, tag: 'alltag', expl: 'MIR ist kalt (не «ich bin kalt» — это «я холодная по характеру»). zumachen — закрывать.' },
        { type: 'order', words: ['Wollen', 'wir', 'einen', 'Film', 'schauen'], tag: 'alltag', expl: 'Wollen wir einen Film schauen? — Посмотрим фильм?' },
        { type: 'mc', q: '«Помоги мне, пожалуйста, на кухне»:', opts: ['Hilf mir bitte in der Küche!', 'Helf mich bitte in der Küche!', 'Hilfst mir bitte in der Küche!'], a: 0, tag: 'alltag', expl: 'Hilf (e→i) + mir (helfen + датив!) — обе твои любимые ловушки в одной фразе.' },
      ]},
    ],
  },
  { id: 'u13', n: 13, title: 'Время, даты, числа', status: 'planned' },
  { id: 'u14', n: 14, title: 'Повторение и пробный экзамен A1', status: 'planned' },
];

// Ежедневная разминка: продуктивное спряжение (твой разрыв «узнаю, но не пишу»).
// Таблица форм выверена вручную — порядок: [ich, du, er/sie/es, wir, ihr, sie/Sie].
// note — короткое правило для разбора. Из этой таблицы генератор собирает
// случайные задания «глагол + лицо», поэтому разминка каждый раз разная, но всегда верная.
const CONJ_PERSONS = [
  { de: 'ich', ru: 'я', i: 0 },
  { de: 'du', ru: 'ты', i: 1 },
  { de: 'er', ru: 'он', i: 2 },
  { de: 'sie', ru: 'она', i: 2 },
  { de: 'wir', ru: 'мы', i: 3 },
  { de: 'ihr', ru: 'вы (мн.)', i: 4 },
  { de: 'sie', ru: 'они', i: 5 },
];

const CONJ_VERBS = [
  // правильные глаголы
  { inf: 'machen', ru: 'делать', f: ['mache', 'machst', 'macht', 'machen', 'macht', 'machen'], note: 'обычное спряжение' },
  { inf: 'wohnen', ru: 'жить, проживать', f: ['wohne', 'wohnst', 'wohnt', 'wohnen', 'wohnt', 'wohnen'], note: 'обычное спряжение' },
  { inf: 'kommen', ru: 'приходить', f: ['komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'], note: 'обычное спряжение' },
  { inf: 'spielen', ru: 'играть', f: ['spiele', 'spielst', 'spielt', 'spielen', 'spielt', 'spielen'], note: 'обычное спряжение' },
  { inf: 'lernen', ru: 'учить', f: ['lerne', 'lernst', 'lernt', 'lernen', 'lernt', 'lernen'], note: 'обычное спряжение' },
  { inf: 'kaufen', ru: 'покупать', f: ['kaufe', 'kaufst', 'kauft', 'kaufen', 'kauft', 'kaufen'], note: 'обычное спряжение' },
  { inf: 'gehen', ru: 'идти', f: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'], note: 'обычное спряжение' },
  { inf: 'trinken', ru: 'пить', f: ['trinke', 'trinkst', 'trinkt', 'trinken', 'trinkt', 'trinken'], note: 'обычное спряжение' },
  { inf: 'kochen', ru: 'готовить', f: ['koche', 'kochst', 'kocht', 'kochen', 'kocht', 'kochen'], note: 'обычное спряжение' },
  { inf: 'wohnen', ru: 'жить', f: ['wohne', 'wohnst', 'wohnt', 'wohnen', 'wohnt', 'wohnen'], note: 'обычное спряжение' },
  { inf: 'brauchen', ru: 'нуждаться', f: ['brauche', 'brauchst', 'braucht', 'brauchen', 'braucht', 'brauchen'], note: 'обычное спряжение' },
  // основа на -t/-d: вставка -e- в du/er/ihr
  { inf: 'arbeiten', ru: 'работать', f: ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'], note: 'основа на -t, вставка -e- в du/er/ihr' },
  { inf: 'finden', ru: 'находить, считать', f: ['finde', 'findest', 'findet', 'finden', 'findet', 'finden'], note: 'основа на -d, вставка -e- в du/er/ihr' },
  { inf: 'warten', ru: 'ждать', f: ['warte', 'wartest', 'wartet', 'warten', 'wartet', 'warten'], note: 'основа на -t, вставка -e- в du/er/ihr' },
  // основа на -s/-ß/-z: в du только -t
  { inf: 'tanzen', ru: 'танцевать', f: ['tanze', 'tanzt', 'tanzt', 'tanzen', 'tanzt', 'tanzen'], note: 'основа на -z: в du только -t (tanzt)' },
  { inf: 'heißen', ru: 'зваться', f: ['heiße', 'heißt', 'heißt', 'heißen', 'heißt', 'heißen'], note: 'основа на -ß: в du только -t (heißt)' },
  // сильные: a→ä в du/er
  { inf: 'fahren', ru: 'ехать', f: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'], note: 'сильный: a→ä в du/er' },
  { inf: 'schlafen', ru: 'спать', f: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'], note: 'сильный: a→ä в du/er' },
  { inf: 'tragen', ru: 'нести, носить', f: ['trage', 'trägst', 'trägt', 'tragen', 'tragt', 'tragen'], note: 'сильный: a→ä в du/er' },
  { inf: 'fallen', ru: 'падать', f: ['falle', 'fällst', 'fällt', 'fallen', 'fallt', 'fallen'], note: 'сильный: a→ä в du/er' },
  // сильные: e→i в du/er
  { inf: 'essen', ru: 'есть, кушать', f: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'], note: 'сильный: e→i в du/er (du isst)' },
  { inf: 'geben', ru: 'давать', f: ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'], note: 'сильный: e→i в du/er' },
  { inf: 'sprechen', ru: 'говорить', f: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'], note: 'сильный: e→i в du/er' },
  { inf: 'helfen', ru: 'помогать', f: ['helfe', 'hilfst', 'hilft', 'helfen', 'helft', 'helfen'], note: 'сильный: e→i в du/er' },
  { inf: 'nehmen', ru: 'брать', f: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'], note: 'неправильный: nehmen → du nimmst, er nimmt' },
  // сильные: e→ie в du/er
  { inf: 'sehen', ru: 'видеть', f: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'], note: 'сильный: e→ie в du/er' },
  { inf: 'lesen', ru: 'читать', f: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'], note: 'сильный: e→ie в du/er (du liest)' },
  // неправильные
  { inf: 'sein', ru: 'быть', f: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], note: 'неправильный — учить наизусть' },
  { inf: 'haben', ru: 'иметь', f: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], note: 'неправильный: du hast, er hat (без -b-)' },
  { inf: 'werden', ru: 'становиться', f: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], note: 'неправильный: du wirst, er wird' },
  { inf: 'wissen', ru: 'знать (факт)', f: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'], note: 'неправильный: ich/er weiß' },
  // модальные: в ich и er нет окончания, меняется корневая гласная
  { inf: 'können', ru: 'мочь, уметь', f: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], note: 'модальный: ich и er без окончания (kann)' },
  { inf: 'müssen', ru: 'быть должным', f: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], note: 'модальный: ich и er без окончания (muss)' },
  { inf: 'wollen', ru: 'хотеть', f: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], note: 'модальный: ich и er без окончания (will)' },
  { inf: 'dürfen', ru: 'иметь разрешение', f: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'], note: 'модальный: ich и er без окончания (darf)' },
  { inf: 'mögen', ru: 'любить, нравиться', f: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'], note: 'модальный: ich и er без окончания (mag)' },
  // ещё правильные
  { inf: 'lieben', ru: 'любить', f: ['liebe', 'liebst', 'liebt', 'lieben', 'liebt', 'lieben'], note: 'обычное спряжение' },
  { inf: 'suchen', ru: 'искать', f: ['suche', 'suchst', 'sucht', 'suchen', 'sucht', 'suchen'], note: 'обычное спряжение' },
  { inf: 'bringen', ru: 'приносить', f: ['bringe', 'bringst', 'bringt', 'bringen', 'bringt', 'bringen'], note: 'обычное спряжение' },
  { inf: 'verstehen', ru: 'понимать', f: ['verstehe', 'verstehst', 'versteht', 'verstehen', 'versteht', 'verstehen'], note: 'обычное спряжение' },
  { inf: 'bezahlen', ru: 'платить', f: ['bezahle', 'bezahlst', 'bezahlt', 'bezahlen', 'bezahlt', 'bezahlen'], note: 'обычное спряжение' },
  { inf: 'bleiben', ru: 'оставаться', f: ['bleibe', 'bleibst', 'bleibt', 'bleiben', 'bleibt', 'bleiben'], note: 'обычное спряжение' },
  { inf: 'schreiben', ru: 'писать', f: ['schreibe', 'schreibst', 'schreibt', 'schreiben', 'schreibt', 'schreiben'], note: 'обычное спряжение' },
  // ещё сильные
  { inf: 'laufen', ru: 'бежать, идти пешком', f: ['laufe', 'läufst', 'läuft', 'laufen', 'lauft', 'laufen'], note: 'сильный: au→äu в du/er' },
  { inf: 'waschen', ru: 'мыть, стирать', f: ['wasche', 'wäschst', 'wäscht', 'waschen', 'wascht', 'waschen'], note: 'сильный: a→ä в du/er' },
  { inf: 'treffen', ru: 'встречать', f: ['treffe', 'triffst', 'trifft', 'treffen', 'trefft', 'treffen'], note: 'сильный: e→i в du/er' },
  { inf: 'vergessen', ru: 'забывать', f: ['vergesse', 'vergisst', 'vergisst', 'vergessen', 'vergesst', 'vergessen'], note: 'сильный: e→i в du/er' },
];

// латинский вариант умлаутов, чтобы принимать и «faehrt», и «fährt»
function asciiUml(s) {
  return s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
}

// Одно задание на спряжение: случайный глагол + лицо
function conjItem(v) {
  const p = CONJ_PERSONS[Math.floor(Math.random() * CONJ_PERSONS.length)];
  const form = v.f[p.i];
  const a = [form];
  if (asciiUml(form) !== form) a.push(asciiUml(form));
  const who = p.de === 'sie' ? `sie (${p.ru})` : p.de;
  return {
    type: 'fill', tag: 'konj',
    q: `${who} (${v.inf}) → ${p.de === 'sie' ? 'sie' : p.de} ___ <i>(${v.ru})</i>`,
    a,
    expl: `${v.inf}: ${v.note} → ${p.de} ${form}.`,
  };
}

// Существительные из словарных колод + «Мои слова» (с выверенным родом и мн.ч.)
function nounPool() {
  const pool = [];
  DECKS.forEach(d => { if (d.cat === 'words') d.cards.forEach(c => { if (/^(der|die|das)\s/i.test(c.de)) pool.push(c); }); });
  const my = (typeof Store !== 'undefined' && Store.data && Store.data.myWords) || [];
  my.forEach(c => { if (/^(der|die|das)\s/i.test(c.de)) pool.push(c); });
  return pool;
}

// Задание на артикль (род): «___ Tisch?» → der/die/das
function articleItem(card) {
  const m = card.de.match(/^(der|die|das)\s+(.+)/i);
  const art = m[1].toLowerCase(), noun = m[2];
  const gender = art === 'der' ? 'мужской' : art === 'die' ? 'женский' : 'средний';
  return {
    type: 'mc', tag: 'artikel',
    q: `___ ${noun}? <i>(${card.ru})</i>`,
    opts: ['der', 'die', 'das'], a: ['der', 'die', 'das'].indexOf(art),
    expl: `${m[1]} ${noun} — ${gender} род.`,
  };
}

// Задание на множественное число: «der Tisch → ?»
function pluralItem(card) {
  const pl = card.pl;                       // напр. «die Tische»
  const noun = pl.replace(/^die\s+/i, '');  // «Tische»
  const a = [pl, noun];
  if (asciiUml(pl) !== pl) a.push(asciiUml(pl), asciiUml(noun));
  return {
    type: 'fill', tag: 'plural',
    q: `Множественное число: ${card.de} → ?`,
    a,
    expl: `${card.de} → ${pl}.`,
  };
}

// Свежая смешанная разминка: спряжение глаголов + артикли/мн.ч. из твоих карточек.
// Существительные берутся из колод и «Мои слова» — диапазон растёт по мере учёбы.
function buildWarmup(n) {
  n = n || 10;
  const items = [];
  const verbs = [...CONJ_VERBS].sort(() => Math.random() - 0.5);
  const nouns = nounPool().sort(() => Math.random() - 0.5);

  const nConj = nouns.length ? Math.max(4, Math.round(n * 0.5)) : n;
  for (let k = 0; k < nConj && k < verbs.length; k++) items.push(conjItem(verbs[k]));

  let ni = 0;
  while (items.length < n && ni < nouns.length) {
    const c = nouns[ni++];
    if (/^die\s/i.test(c.pl) && Math.random() < 0.5) items.push(pluralItem(c));
    else items.push(articleItem(c));
  }
  // если существительных не хватило — добиваем спряжением
  let vi = nConj;
  while (items.length < n && vi < verbs.length) items.push(conjItem(verbs[vi++]));

  items.sort(() => Math.random() - 0.5);
  return { id: 'warmup', title: 'Разминка: спряжение и формы', items: items.slice(0, n) };
}

// Грамматические темы — для ссылок-чипов из карточек на уроки
const TOPICS = {
  akk: { name: 'аккузатив', unit: 'u5' },
  dat: { name: 'датив', unit: 'u7' },
  modal: { name: 'модальные глаголы', unit: 'u6' },
  sep: { name: 'отделяемые глаголы', unit: 'u6' },
  imp: { name: 'императив', unit: 'u12' },
  perfekt: { name: 'Perfekt', unit: 'u8' },
};

/* ===== Дрилл падежей: выверенные таблицы управления (без ИИ) ===== */

// Определённый артикль по роду и падежу
const ART_FORM = {
  der: { nom: 'der', akk: 'den', dat: 'dem' },
  die: { nom: 'die', akk: 'die', dat: 'der' },
  das: { nom: 'das', akk: 'das', dat: 'dem' },
};

// Глаголы и предлоги с фиксированным падежом
const CASE_GOV = [
  { w: 'sehen', kind: 'verb', c: 'akk', tpl: 'Ich sehe', ru: 'видеть' },
  { w: 'suchen', kind: 'verb', c: 'akk', tpl: 'Ich suche', ru: 'искать' },
  { w: 'brauchen', kind: 'verb', c: 'akk', tpl: 'Wir brauchen', ru: 'нуждаться' },
  { w: 'finden', kind: 'verb', c: 'akk', tpl: 'Ich finde', ru: 'находить' },
  { w: 'helfen', kind: 'verb', c: 'dat', tpl: 'Ich helfe', ru: 'помогать' },
  { w: 'danken', kind: 'verb', c: 'dat', tpl: 'Wir danken', ru: 'благодарить' },
  { w: 'gefallen', kind: 'verb', c: 'dat', tpl: 'Das gefällt', ru: 'нравиться' },
  { w: 'gehören', kind: 'verb', c: 'dat', tpl: 'Das gehört', ru: 'принадлежать' },
  { w: 'für', kind: 'prep', c: 'akk' },
  { w: 'ohne', kind: 'prep', c: 'akk' },
  { w: 'durch', kind: 'prep', c: 'akk' },
  { w: 'gegen', kind: 'prep', c: 'akk' },
  { w: 'mit', kind: 'prep', c: 'dat' },
  { w: 'von', kind: 'prep', c: 'dat' },
  { w: 'zu', kind: 'prep', c: 'dat' },
  { w: 'bei', kind: 'prep', c: 'dat' },
  { w: 'aus', kind: 'prep', c: 'dat' },
];

// Wechselpräpositionen: wo? → Dativ, wohin? → Akkusativ
const WECHSEL_PREPS = ['auf', 'in', 'unter', 'neben', 'hinter', 'vor', 'an', 'über'];
// Существительные-«места» для wo/wohin (род выверен)
const LOC_NOUNS = [
  { de: 'der Tisch', ru: 'стол' }, { de: 'der Schrank', ru: 'шкаф' },
  { de: 'das Bett', ru: 'кровать' }, { de: 'der Stuhl', ru: 'стул' },
  { de: 'die Wand', ru: 'стена' }, { de: 'der Boden', ru: 'пол' },
  { de: 'die Küche', ru: 'кухня' }, { de: 'das Zimmer', ru: 'комната' },
  { de: 'das Sofa', ru: 'диван' }, { de: 'die Tür', ru: 'дверь' },
];

function splitNoun(card) {
  const m = card.de.match(/^(der|die|das)\s+(.+)/i);
  return m ? { art: m[1].toLowerCase(), noun: m[2] } : null;
}

// Варианты ответа для данного рода: номинатив/аккузатив/датив (без повторов)
function artOptions(gender) {
  return [...new Set([ART_FORM[gender].nom, ART_FORM[gender].akk, ART_FORM[gender].dat, gender === 'die' ? 'den' : 'die'])].slice(0, 3);
}

const CASE_RU = { akk: 'аккузатив', dat: 'датив' };
const GENDER_RU = { der: 'м.р.', die: 'ж.р.', das: 'ср.р.' };

// Задание «глагол/предлог + падеж»
function govItem(g, card) {
  const n = splitNoun(card);
  const correct = ART_FORM[n.art][g.c];
  const opts = artOptions(n.art).sort(() => Math.random() - 0.5);
  const q = g.kind === 'verb'
    ? `${g.tpl} ___ ${n.noun}. <i>(${n.art} ${n.noun} — ${card.ru})</i>`
    : `${g.w} ___ ${n.noun} <i>(${n.art} ${n.noun} — ${card.ru})</i>`;
  return {
    type: 'mc', tag: 'case-drill', q, opts, a: opts.indexOf(correct),
    expl: `${g.w} всегда + ${CASE_RU[g.c]}${g.ru ? ` (${g.ru})` : ''}; ${n.art} ${n.noun} (${GENDER_RU[n.art]}) → ${correct} ${n.noun}.`,
  };
}

// Задание Wechselpräposition: wo? (Dativ) или wohin? (Akkusativ)
function wechselItem() {
  const prep = WECHSEL_PREPS[Math.floor(Math.random() * WECHSEL_PREPS.length)];
  const loc = LOC_NOUNS[Math.floor(Math.random() * LOC_NOUNS.length)];
  const n = splitNoun(loc);
  const isWo = Math.random() < 0.5;
  const c = isWo ? 'dat' : 'akk';
  const correct = ART_FORM[n.art][c];
  const opts = artOptions(n.art).sort(() => Math.random() - 0.5);
  const q = isWo
    ? `Die Lampe ist ${prep} ___ ${n.noun}. <i>(wo? — где?; ${n.art} ${n.noun})</i>`
    : `Ich stelle die Lampe ${prep} ___ ${n.noun}. <i>(wohin? — куда?; ${n.art} ${n.noun})</i>`;
  return {
    type: 'mc', tag: 'wechsel', q, opts, a: opts.indexOf(correct),
    expl: `${isWo ? 'wo? (где?) → Датив' : 'wohin? (куда?) → Аккузатив'}: ${prep} ${correct} ${n.noun}. ${GENDER_RU[n.art]}${!isWo && n.art === 'die' ? ' — ж.р. в аккузативе не меняется' : ''}.${(prep === 'in' || prep === 'an') && correct === 'dem' ? ` Разговорное сокращение: ${prep} + dem = ${prep === 'in' ? 'im' : 'am'}.` : ''}`,
  };
}

// Свежий дрилл падежей: глаголы/предлоги с падежом + wo/wohin
function buildCaseDrill(n) {
  n = n || 10;
  const items = [];
  const gov = [...CASE_GOV].sort(() => Math.random() - 0.5);
  const nouns = nounPool().sort(() => Math.random() - 0.5);
  const nGov = Math.round(n * 0.6);
  for (let k = 0; k < nGov && k < gov.length && k < nouns.length; k++) items.push(govItem(gov[k], nouns[k]));
  while (items.length < n) items.push(wechselItem());
  items.sort(() => Math.random() - 0.5);
  return { id: 'casedrill', title: 'Дрилл падежей', items: items.slice(0, n) };
}

// Словарь: слово учится с артиклем и множественным числом
const DECKS = [
  { id: 'haus', title: 'Дом и быт', cat: 'words', cards: [
    { de: 'der Tisch', pl: 'die Tische', ru: 'стол' },
    { de: 'der Stuhl', pl: 'die Stühle', ru: 'стул' },
    { de: 'das Bett', pl: 'die Betten', ru: 'кровать' },
    { de: 'der Schrank', pl: 'die Schränke', ru: 'шкаф' },
    { de: 'die Lampe', pl: 'die Lampen', ru: 'лампа' },
    { de: 'das Fenster', pl: 'die Fenster', ru: 'окно' },
    { de: 'die Tür', pl: 'die Türen', ru: 'дверь' },
    { de: 'der Schlüssel', pl: 'die Schlüssel', ru: 'ключ' },
    { de: 'die Küche', pl: 'die Küchen', ru: 'кухня' },
    { de: 'das Zimmer', pl: 'die Zimmer', ru: 'комната' },
    { de: 'die Wohnung', pl: 'die Wohnungen', ru: 'квартира' },
    { de: 'das Haus', pl: 'die Häuser', ru: 'дом' },
    { de: 'der Spiegel', pl: 'die Spiegel', ru: 'зеркало' },
    { de: 'der Kühlschrank', pl: 'die Kühlschränke', ru: 'холодильник' },
    { de: 'die Dusche', pl: 'die Duschen', ru: 'душ' },
    { de: 'der Boden', pl: 'die Böden', ru: 'пол' },
    { de: 'die Wand', pl: 'die Wände', ru: 'стена' },
    { de: 'der Mülleimer', pl: 'die Mülleimer', ru: 'мусорное ведро' },
  ]},
  { id: 'essen', title: 'Еда и напитки', cat: 'words', cards: [
    { de: 'das Brot', pl: 'die Brote', ru: 'хлеб' },
    { de: 'der Käse', pl: '—', ru: 'сыр' },
    { de: 'der Apfel', pl: 'die Äpfel', ru: 'яблоко' },
    { de: 'die Milch', pl: '—', ru: 'молоко' },
    { de: 'das Wasser', pl: '—', ru: 'вода' },
    { de: 'das Ei', pl: 'die Eier', ru: 'яйцо' },
    { de: 'das Fleisch', pl: '—', ru: 'мясо' },
    { de: 'der Fisch', pl: 'die Fische', ru: 'рыба' },
    { de: 'das Gemüse', pl: '—', ru: 'овощи' },
    { de: 'das Obst', pl: '—', ru: 'фрукты' },
    { de: 'der Zucker', pl: '—', ru: 'сахар' },
    { de: 'das Salz', pl: '—', ru: 'соль' },
    { de: 'die Butter', pl: '—', ru: 'сливочное масло' },
    { de: 'der Saft', pl: 'die Säfte', ru: 'сок' },
    { de: 'der Wein', pl: 'die Weine', ru: 'вино' },
    { de: 'das Frühstück', pl: '—', ru: 'завтрак' },
    { de: 'das Abendessen', pl: '—', ru: 'ужин' },
    { de: 'der Kuchen', pl: 'die Kuchen', ru: 'пирог, торт' },
  ]},
  { id: 'stadt', title: 'Город и транспорт', cat: 'words', cards: [
    { de: 'die Stadt', pl: 'die Städte', ru: 'город' },
    { de: 'die Straße', pl: 'die Straßen', ru: 'улица' },
    { de: 'der Bus', pl: 'die Busse', ru: 'автобус' },
    { de: 'die U-Bahn', pl: 'die U-Bahnen', ru: 'метро' },
    { de: 'der Zug', pl: 'die Züge', ru: 'поезд' },
    { de: 'die Haltestelle', pl: 'die Haltestellen', ru: 'остановка' },
    { de: 'der Bahnhof', pl: 'die Bahnhöfe', ru: 'вокзал' },
    { de: 'der Flughafen', pl: 'die Flughäfen', ru: 'аэропорт' },
    { de: 'das Geschäft', pl: 'die Geschäfte', ru: 'магазин' },
    { de: 'der Supermarkt', pl: 'die Supermärkte', ru: 'супермаркет' },
    { de: 'die Apotheke', pl: 'die Apotheken', ru: 'аптека' },
    { de: 'das Krankenhaus', pl: 'die Krankenhäuser', ru: 'больница' },
    { de: 'der Platz', pl: 'die Plätze', ru: 'площадь' },
    { de: 'die Brücke', pl: 'die Brücken', ru: 'мост' },
    { de: 'die Kirche', pl: 'die Kirchen', ru: 'церковь' },
    { de: 'das Büro', pl: 'die Büros', ru: 'офис (не «office»!)' },
  ]},
  { id: 'verben', title: 'Глаголы дня', cat: 'words', cards: [
    { de: 'aufstehen', pl: 'отделяемый: ich stehe auf', ru: 'вставать' },
    { de: 'frühstücken', pl: 'ich frühstücke', ru: 'завтракать' },
    { de: 'arbeiten', pl: 'du arbeitest', ru: 'работать' },
    { de: 'einkaufen', pl: 'отделяемый: ich kaufe ein', ru: 'делать покупки' },
    { de: 'kochen', pl: 'ich koche', ru: 'готовить' },
    { de: 'fernsehen', pl: 'отделяемый: er sieht fern', ru: 'смотреть телевизор' },
    { de: 'schlafen', pl: 'er schläft (a→ä)', ru: 'спать' },
    { de: 'anrufen', pl: 'отделяемый: ich rufe an', ru: 'звонить (по телефону)' },
    { de: 'helfen + Dativ', pl: 'du hilfst (e→i)', ru: 'помогать (кому-л.)' },
    { de: 'brauchen + Akk.', pl: 'ich brauche', ru: 'нуждаться (в чём-л.)' },
    { de: 'tanzen', pl: 'ich tanze', ru: 'танцевать' },
    { de: 'anfangen', pl: 'отделяемый: es fängt an', ru: 'начинать(ся)' },
  ]},
  { id: 'pmz', title: '📋 ПМЖ и бюрократия', cat: 'words', cards: [
    { de: 'die Ausländerbehörde', pl: 'die Ausländerbehörden', ru: 'ведомство по делам иностранцев' },
    { de: 'der Aufenthaltstitel', pl: 'die Aufenthaltstitel', ru: 'вид на жительство (документ)' },
    { de: 'die Niederlassungserlaubnis', pl: '—', ru: 'разрешение на ПМЖ' },
    { de: 'der Termin', pl: 'die Termine', ru: 'запись, приём (в ведомстве)' },
    { de: 'der Antrag', pl: 'die Anträge', ru: 'заявление, ходатайство' },
    { de: 'beantragen', pl: 'ich beantrage', ru: 'подавать заявление (на что-л.)' },
    { de: 'das Formular', pl: 'die Formulare', ru: 'бланк, формуляр' },
    { de: 'ausfüllen', pl: 'отделяемый: ich fülle aus', ru: 'заполнять (бланк)' },
    { de: 'die Unterlagen (Pl.)', pl: '—', ru: 'документы (пакет документов)' },
    { de: 'die Anmeldung', pl: 'die Anmeldungen', ru: 'регистрация по месту жительства' },
    { de: 'die Bescheinigung', pl: 'die Bescheinigungen', ru: 'справка' },
    { de: 'der Reisepass', pl: 'die Reisepässe', ru: 'загранпаспорт' },
    { de: 'das Visum', pl: 'die Visa', ru: 'виза' },
    { de: 'verlängern', pl: 'ich verlängere', ru: 'продлевать (визу, ВНЖ)' },
    { de: 'die Krankenversicherung', pl: 'die Krankenversicherungen', ru: 'медицинская страховка' },
    { de: 'der Arbeitsvertrag', pl: 'die Arbeitsverträge', ru: 'трудовой договор' },
    { de: 'das Einkommen', pl: 'die Einkommen', ru: 'доход' },
    { de: 'die Geburtsurkunde', pl: 'die Geburtsurkunden', ru: 'свидетельство о рождении' },
    { de: 'die Heiratsurkunde', pl: 'die Heiratsurkunden', ru: 'свидетельство о браке' },
    { de: 'das Führungszeugnis', pl: 'die Führungszeugnisse', ru: 'справка о несудимости' },
    { de: 'die Staatsangehörigkeit', pl: 'die Staatsangehörigkeiten', ru: 'гражданство' },
    { de: 'die Frist', pl: 'die Fristen', ru: 'срок (дедлайн)' },
    { de: 'unterschreiben', pl: 'ich unterschreibe', ru: 'подписывать' },
    { de: 'die Gebühr', pl: 'die Gebühren', ru: 'пошлина, сбор' },
  ]},
  { id: 'kueche', title: '🍳 Кухня и готовка', cat: 'words', cards: [
    { de: 'schneiden', pl: 'ich schneide', ru: 'резать' },
    { de: 'braten', pl: 'er brät (a→ä)', ru: 'жарить' },
    { de: 'backen', pl: 'ich backe', ru: 'печь, выпекать' },
    { de: 'rühren', pl: 'ich rühre', ru: 'мешать, помешивать' },
    { de: 'schälen', pl: 'ich schäle', ru: 'чистить (овощи, фрукты)' },
    { de: 'würzen', pl: 'ich würze', ru: 'приправлять' },
    { de: 'probieren', pl: 'ich probiere', ru: 'пробовать (на вкус)' },
    { de: 'aufwärmen', pl: 'отделяемый: ich wärme auf', ru: 'разогревать' },
    { de: 'der Topf', pl: 'die Töpfe', ru: 'кастрюля' },
    { de: 'die Pfanne', pl: 'die Pfannen', ru: 'сковорода' },
    { de: 'der Herd', pl: 'die Herde', ru: 'плита' },
    { de: 'der Ofen', pl: 'die Öfen', ru: 'духовка' },
    { de: 'das Messer', pl: 'die Messer', ru: 'нож' },
    { de: 'der Löffel', pl: 'die Löffel', ru: 'ложка' },
    { de: 'die Gabel', pl: 'die Gabeln', ru: 'вилка' },
    { de: 'der Teller', pl: 'die Teller', ru: 'тарелка' },
    { de: 'die Schüssel', pl: 'die Schüsseln', ru: 'миска' },
    { de: 'das Schneidebrett', pl: 'die Schneidebretter', ru: 'разделочная доска' },
    { de: 'das Rezept', pl: 'die Rezepte', ru: 'рецепт' },
    { de: 'die Zutaten (Pl.)', pl: '—', ru: 'ингредиенты' },
    { de: 'die Zwiebel', pl: 'die Zwiebeln', ru: 'лук' },
    { de: 'der Knoblauch', pl: '—', ru: 'чеснок' },
    { de: 'die Kartoffel', pl: 'die Kartoffeln', ru: 'картофель' },
    { de: 'die Spülmaschine', pl: 'die Spülmaschinen', ru: 'посудомоечная машина' },
  ]},
  { id: 'paar', title: '💬 Фразы для двоих', cat: 'phrases', cards: [
    { de: 'Kannst du bitte das Fenster aufmachen?', pl: 'aufmachen — открывать', ru: 'Можешь открыть окно?', topics: ['modal', 'sep'] },
    { de: 'Mach bitte das Fenster zu!', pl: 'zumachen — закрывать', ru: 'Закрой, пожалуйста, окно!', topics: ['imp', 'sep'] },
    { de: 'Bringst du mir einen Tee?', pl: 'mir — датив!', ru: 'Принесёшь мне чай?', topics: ['dat', 'akk'] },
    { de: 'Was willst du heute Abend schauen?', pl: 'инфинитив в конце', ru: 'Что хочешь сегодня посмотреть?', topics: ['modal'] },
    { de: 'Was gibt’s zum Abendessen?', pl: 'es gibt + Akk', ru: 'Что на ужин?', topics: ['akk'] },
    { de: 'Wollen wir zusammen kochen?', pl: 'Wollen wir…? = давай…?', ru: 'Давай готовить вместе?', topics: ['modal'] },
    { de: 'Kannst du den Tisch decken?', pl: 'den Tisch decken', ru: 'Накроешь на стол?', topics: ['modal', 'akk'] },
    { de: 'Ich habe Hunger.', pl: 'досл. «имею голод»', ru: 'Я голодная.', topics: ['akk'] },
    { de: 'Ich habe Durst.', pl: '', ru: 'Я хочу пить.', topics: ['akk'] },
    { de: 'Mir ist kalt.', pl: 'НЕ «ich bin kalt»!', ru: 'Мне холодно.', topics: ['dat'] },
    { de: 'Mir ist warm.', pl: '', ru: 'Мне жарко.', topics: ['dat'] },
    { de: 'Das schmeckt so lecker!', pl: 'schmecken + Dat', ru: 'Это так вкусно!', topics: ['dat'] },
    { de: 'Schatz, wo ist mein Handy?', pl: 'Schatz = «сокровище»', ru: 'Дорогой, где мой телефон?' },
    { de: 'Mach bitte die Musik leiser!', pl: 'leiser — потише', ru: 'Сделай музыку потише!', topics: ['imp'] },
    { de: 'Mach bitte das Licht aus!', pl: 'ausmachen — выключать', ru: 'Выключи, пожалуйста, свет!', topics: ['imp', 'sep'] },
    { de: 'Hilf mir bitte in der Küche!', pl: 'Hilf! + mir (Dat)', ru: 'Помоги мне на кухне!', topics: ['imp', 'dat'] },
    { de: 'Wollen wir spazieren gehen?', pl: '', ru: 'Пойдём прогуляемся?', topics: ['modal'] },
    { de: 'Ich bin gleich fertig.', pl: 'gleich — сейчас, скоро', ru: 'Я почти готова.' },
    { de: 'Kannst du mich abholen?', pl: 'abholen — забирать', ru: 'Можешь меня забрать?', topics: ['modal', 'sep', 'akk'] },
    { de: 'Ich liebe dich.', pl: 'lieben + Akk: dich', ru: 'Я тебя люблю.', topics: ['akk'] },
  ]},
  { id: 'cases', title: '⚖️ Падежи: предлоги и глаголы', cat: 'phrases', isCase: true, cards: [
    { de: 'Dativ', ru: 'mit + ?', pl: 'mit dem Bus' },
    { de: 'Akkusativ', ru: 'für + ?', pl: 'für den Vater, für mich' },
    { de: 'Akkusativ', ru: 'ohne + ?', pl: 'ohne den Schlüssel' },
    { de: 'Dativ', ru: 'zu + ?', pl: 'zum Arzt (zu + dem)' },
    { de: 'Dativ', ru: 'von + ?', pl: 'von der Oma' },
    { de: 'Dativ', ru: 'bei + ?', pl: 'bei meinen Eltern' },
    { de: 'Dativ', ru: 'aus + ?', pl: 'aus der Schweiz' },
    { de: 'Dativ', ru: 'nach + ?', pl: 'nach der Arbeit' },
    { de: 'Akkusativ', ru: 'gegen + ?', pl: 'gegen die Wand' },
    { de: 'Akkusativ', ru: 'durch + ?', pl: 'durch den Park' },
    { de: 'Dativ', ru: 'seit + ?', pl: 'seit einem Jahr' },
    { de: 'Dativ', ru: 'helfen + ?', pl: 'Ich helfe dem Mann' },
    { de: 'Dativ', ru: 'danken + ?', pl: 'Ich danke dir' },
    { de: 'Dativ', ru: 'gefallen + ?', pl: 'Der Film gefällt mir' },
    { de: 'Dativ', ru: 'gehören + ?', pl: 'Das gehört ihr' },
    { de: 'Akkusativ', ru: 'sehen + ?', pl: 'Ich sehe den Mann' },
    { de: 'Akkusativ', ru: 'brauchen + ?', pl: 'Ich brauche einen Stift' },
    { de: 'Dativ', ru: 'Wechselpräp. + wo? (где?)', pl: 'Die Lampe hängt über dem Tisch' },
    { de: 'Akkusativ', ru: 'Wechselpräp. + wohin? (куда?)', pl: 'Ich lege das Buch auf den Tisch' },
    { de: 'Dativ', ru: 'schmecken + ?', pl: 'Die Pizza schmeckt mir' },
  ]},
];
