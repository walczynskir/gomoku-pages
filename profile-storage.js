(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FiveProfileStorage = api;
})(globalThis, () => {
  function create(storage, keys) {
    const durable = ['prefs', 'results', 'achievements'];

    function profile() {
      const raw = storage.getItem(keys.profile);
      if (raw === null) return null;
      const snapshot = JSON.parse(raw);
      if (!snapshot || snapshot.version !== 1 || !durable.every(key => Object.hasOwn(snapshot, key))) {
        throw Error('Invalid profile');
      }
      return snapshot;
    }

    function mirror(snapshot, fields) {
      for (const key of fields) {
        try {
          storage.setItem(keys[key], JSON.stringify(snapshot[key]));
        } catch { /* Older keys are best-effort copies of the committed profile. */ }
      }
    }

    function committedStart() {
      try {
        return profile()?.initialGame;
      } catch {
        // A damaged profile must still allow the independent game save to be read.
        return undefined;
      }
    }

    function read(key) {
      if (durable.includes(key)) {
        const snapshot = profile();
        if (snapshot) return snapshot[key];
      }
      const saved = JSON.parse(storage.getItem(keys[key]));
      if (key !== 'game') return saved;
      const initialGame = committedStart();
      // The new start is committed before mirroring. Later moves use the original game key.
      return initialGame && saved?.id !== initialGame.id ? initialGame : saved;
    }

    function write(key, value) {
      const snapshot = durable.includes(key) ? profile() : null;
      if (!snapshot) {
        storage.setItem(keys[key], JSON.stringify(value));
        return;
      }
      snapshot[key] = value;
      storage.setItem(keys.profile, JSON.stringify(snapshot));
      mirror(snapshot, durable);
    }

    function commit(prefs, progress, game) {
      const snapshot = {
        version: 1,
        prefs,
        results: progress.results,
        achievements: { ...progress.achievements, unlockedThemes: progress.unlockedThemes }
      };
      const initialGame = game ?? committedStart();
      if (initialGame) snapshot.initialGame = initialGame;
      storage.setItem(keys.profile, JSON.stringify(snapshot));
      mirror(snapshot, durable);
      if (game) mirror({ game }, ['game']);
    }

    return { read, write, commit };
  }
  return { create };
});
