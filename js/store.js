/* Öğrenci verileri – tarayıcının yerel deposunda (localStorage) tutulur */
const Store = (() => {
  const KEY = 'mat5_hazirlik_v1';
  let db;
  const blank = () => ({ settings: { theme: 'safir', fs: 1, vol: 0.9, muted: false, board: false, speed: 1, cc: true, pin: '' },
                         students: [], current: null });
  function load() {
    try { db = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch (e) { db = blank(); }
    db.settings = Object.assign(blank().settings, db.settings || {});
    db.students = db.students || [];
    if (!['safir', 'gece', 'zumrut', 'mercan', 'grafit'].includes(db.settings.theme)) db.settings.theme = ({ gece: 'gece', orman: 'zumrut', gunbatimi: 'mercan' })[db.settings.theme] || 'safir';
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }
  load();
  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

  return {
    get settings() { return db.settings; },
    setSetting(k, v) { db.settings[k] = v; save(); },
    students() { return db.students; },
    current() { return db.students.find(s => s.id === db.current) || null; },
    addStudent(name, no, sinif) {
      const s = { id: uid(), name: name.trim(), no: (no || '').trim(), sinif: (sinif || '').trim(), created: Date.now(), lessons: {} };
      db.students.push(s); db.current = s.id; save(); return s;
    },
    select(id) { db.current = id; save(); },
    logout() { db.current = null; save(); },
    removeStudent(id) { db.students = db.students.filter(s => s.id !== id); if (db.current === id) db.current = null; save(); },
    rec(lessonId) {
      const s = this.current(); if (!s) return null;
      s.lessons[lessonId] = s.lessons[lessonId] || { watched: false, scenes: [], best: null, attempts: [], watchSec: 0 };
      return s.lessons[lessonId];
    },
    markScene(lessonId, idx, total) {
      const r = this.rec(lessonId); if (!r) return;
      if (!r.scenes.includes(idx)) r.scenes.push(idx);
      if (r.scenes.length >= total && !r.watched) { r.watched = true; r.watchedAt = Date.now(); }
      save();
    },
    addWatch(lessonId, sec) { const r = this.rec(lessonId); if (!r) return; r.watchSec = Math.round((r.watchSec || 0) + sec); save(); },
    addAttempt(lessonId, score, total, wrongs) {
      const r = this.rec(lessonId); if (!r) return;
      const pct = Math.round(score / total * 100);
      r.attempts.push({ t: Date.now(), score, total, pct, wrongs });
      if (r.attempts.length > 30) r.attempts.shift();
      if (r.best === null || pct > r.best) r.best = pct;
      save(); return pct;
    },
    notes(lessonId) { const r = this.current() && this.current().lessons[lessonId]; return (r && r.notes) || []; },
    addNote(lessonId, si, t, text) { const r = this.rec(lessonId); if (!r) return null; r.notes = r.notes || []; const n = { id: uid(), si, t: Math.round(t * 10) / 10, text: text.trim(), at: Date.now() }; r.notes.push(n); r.notes.sort((a, b) => a.si - b.si || a.t - b.t); save(); return n; },
    updateNote(lessonId, id, text) { const n = this.notes(lessonId).find(x => x.id === id); if (n) { n.text = text.trim(); n.edited = Date.now(); save(); } },
    deleteNote(lessonId, id) { const r = this.rec(lessonId); if (r && r.notes) { r.notes = r.notes.filter(x => x.id !== id); save(); } },
    exportJSON() { return JSON.stringify(db, null, 2); },
    importJSON(txt, merge) {
      const d = JSON.parse(txt);
      if (!d || !Array.isArray(d.students)) throw new Error('Geçersiz dosya');
      if (merge) {
        d.students.forEach(ns => {
          const ex = db.students.find(s => s.id === ns.id);
          if (!ex) db.students.push(ns);
          else Object.keys(ns.lessons || {}).forEach(k => {
            const a = ex.lessons[k], b = ns.lessons[k];
            if (!a) ex.lessons[k] = b;
            else { a.watched = a.watched || b.watched; a.best = Math.max(a.best ?? -1, b.best ?? -1); if (a.best < 0) a.best = null;
                   a.attempts = a.attempts.concat(b.attempts || []).sort((x, y) => x.t - y.t).slice(-30);
                   a.scenes = [...new Set(a.scenes.concat(b.scenes || []))]; const ids = new Set((a.notes || []).map(n => n.id)); a.notes = (a.notes || []).concat((b.notes || []).filter(n => !ids.has(n.id))); a.watchSec = Math.max(a.watchSec || 0, b.watchSec || 0); }
          });
        });
      } else { db.students = d.students; db.current = null; }
      save();
    },
    save
  };
})();
