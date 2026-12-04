const KEY = "cnqz-math-v1";

export function emptyDB() {
  return { version: 1, activeId: null, students: [], exams: {}, attempts: {}, wrong: {}, stars: {} };
}

export function loadDB() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyDB();
    const db = JSON.parse(raw);
    return { ...emptyDB(), ...db, version: 1 };
  } catch {
    return emptyDB();
  }
}

export function saveDB(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

export function activeStudent(db) {
  return db.students.find((s) => s.id === db.activeId) || null;
}
