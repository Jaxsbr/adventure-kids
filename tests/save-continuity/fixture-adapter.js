// Browser-side test double. Its two storage layouts and backup format belong to the fixture.
(() => {
  const databaseName = 'adventure-kids--test--save-continuity';
  const currentStores = ['profiles', 'attempts'];

  function result(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function open(version, upgrade) {
    const request = indexedDB.open(databaseName, version);
    request.onupgradeneeded = ({ oldVersion }) => {
      if (upgrade) upgrade(request.result, request.transaction, oldVersion);
      else request.transaction.abort();
    };
    return result(request);
  }

  async function transaction(version, stores, mode, work) {
    const db = await open(version);
    try {
      const tx = db.transaction(stores, mode);
      const finished = new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
      });
      try {
        const [value] = await Promise.all([work(tx), finished]);
        return value;
      } catch (error) {
        // A synchronous error while queuing writes also needs to roll them back.
        try { tx.abort(); } catch { /* IndexedDB may have already aborted. */ }
        await finished.catch(() => {});
        throw error;
      }
    } finally {
      db.close();
    }
  }

  async function seedLegacy(household) {
    const db = await open(1, db => db.createObjectStore('legacy', { keyPath: 'id' }));
    db.close();
    await transaction(1, 'legacy', 'readwrite', tx => {
      for (const learner of household) tx.objectStore('legacy').add(learner);
    });
  }

  function readLegacy() {
    return transaction(1, 'legacy', 'readonly', tx => result(tx.objectStore('legacy').getAll()));
  }

  function writeLearner(tx, { id, resume, attempts }) {
    for (const attempt of attempts) {
      tx.objectStore('attempts').put({ ...attempt, owner: id });
    }
    // Its success event follows all attempt writes for this learner in the same transaction.
    return tx.objectStore('profiles').put({ id, resume });
  }

  function saveCurrentLearner(learner) {
    return transaction(2, currentStores, 'readwrite', tx => {
      writeLearner(tx, learner);
    });
  }

  async function openCurrent(afterStaging) {
    const db = await open(2, (db, tx, oldVersion) => {
      db.createObjectStore('profiles', { keyPath: 'id' });
      db.createObjectStore('attempts', { keyPath: 'id' }).createIndex('owner', 'owner');
      if (oldVersion === 0) return;

      const scan = tx.objectStore('legacy').openCursor();
      scan.onsuccess = () => {
        const cursor = scan.result;
        if (!cursor) {
          db.deleteObjectStore('legacy');
          return;
        }
        const learner = cursor.value;
        writeLearner(tx, learner).onsuccess = () => {
          if (afterStaging?.(learner.id) === 'interrupt') tx.abort();
          else cursor.continue();
        };
      };
    });
    db.close();
  }

  function readCurrent() {
    return transaction(2, currentStores, 'readonly', async tx => {
      const profiles = await result(tx.objectStore('profiles').getAll());
      const byOwner = tx.objectStore('attempts').index('owner');
      return Promise.all(profiles.map(async profile => {
        const rows = await result(byOwner.getAll(profile.id));
        return { ...profile, attempts: rows.map(({ owner, ...attempt }) => attempt) };
      }));
    });
  }

  async function exportText() {
    return JSON.stringify({ formatVersion: 1, learners: await readCurrent() });
  }

  function importText(text) {
    const backup = JSON.parse(text);
    if (backup?.formatVersion !== 1) throw new Error('Unsupported backup version');
    // Validate the whole fixture before opening a write transaction.
    const valid = Array.isArray(backup.learners) && backup.learners.every(learner =>
      typeof learner?.id === 'string' &&
      typeof learner.resume?.round === 'string' &&
      typeof learner.resume.target === 'string' &&
      Number.isInteger(learner.resume.nextIndex) &&
      Array.isArray(learner.attempts) && learner.attempts.every(attempt =>
        typeof attempt?.id === 'string' && typeof attempt.skill === 'string' &&
        typeof attempt.target === 'string' && typeof attempt.firstKey === 'string' &&
        typeof attempt.hintUsed === 'boolean' &&
        (attempt.correction === null || typeof attempt.correction === 'string')
      )
    );
    if (!valid) throw new Error('Malformed learner record');
    return transaction(2, currentStores, 'readwrite', tx => {
      for (const learner of backup.learners) writeLearner(tx, learner);
    });
  }

  // Keep deliberate wire-format damage on the adapter side of the behavioural tests.
  function damagedBackup(text, damage) {
    const backup = JSON.parse(text);
    if (damage === 'unsupported version') backup.formatVersion++;
    else if (damage === 'malformed second learner') delete backup.learners[1].resume;
    else throw new Error('Unknown damage');
    return JSON.stringify(backup);
  }

  globalThis.saveAdapter = {
    seedLegacy, readLegacy, openCurrent, readCurrent, saveCurrentLearner, exportText, importText, damagedBackup
  };
})();
