// Интервальное повторение (упрощённый SM-2, как в Anki)
const SRS = {
  DAY: 24 * 60 * 60 * 1000,
  NEW_PER_SESSION: 10,

  cardId(deckId, i) { return deckId + ':' + i; },

  state(id) {
    return Store.data.srs[id] || { iv: 0, ease: 2.5, due: 0, reps: 0 };
  },

  // grade: 0 = снова, 1 = хорошо, 2 = легко
  answer(id, grade) {
    const s = this.state(id);
    const now = Date.now();
    if (grade === 0) {
      s.iv = 0;
      s.ease = Math.max(1.3, s.ease - 0.2);
      s.due = now + 10 * 60 * 1000; // через 10 минут
    } else {
      if (s.iv === 0) s.iv = grade === 2 ? 3 : 1;
      else s.iv = Math.round(s.iv * s.ease * (grade === 2 ? 1.3 : 1));
      if (grade === 2) s.ease += 0.1;
      s.due = now + s.iv * this.DAY;
    }
    s.reps++;
    Store.data.srs[id] = s;
    Store.touchToday();
    Store.save();
  },

  // Очередь сессии: просроченные + до NEW_PER_SESSION новых
  queue(deck) {
    const now = Date.now();
    const due = [], fresh = [];
    deck.cards.forEach((c, i) => {
      const id = this.cardId(deck.id, i);
      const s = Store.data.srs[id];
      if (!s) fresh.push({ id, card: c });
      else if (s.due <= now) due.push({ id, card: c });
    });
    return due.concat(fresh.slice(0, this.NEW_PER_SESSION));
  },

  dueCount() {
    const now = Date.now();
    let n = 0;
    const decks = typeof allDecks === 'function' ? allDecks() : DECKS;
    decks.forEach(d => d.cards.forEach((c, i) => {
      const s = Store.data.srs[this.cardId(d.id, i)];
      if (s && s.due <= now) n++;
    }));
    return n;
  },

  learnedCount() {
    let n = 0;
    Object.values(Store.data.srs).forEach(s => { if (s.iv >= 7) n++; });
    return n;
  },
};
