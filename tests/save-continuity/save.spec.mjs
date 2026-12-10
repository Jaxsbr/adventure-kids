import { fileURLToPath } from 'node:url';
import { test as base, expect } from '@playwright/test';

// This projection describes observable learner progress, independent of the storage layout.
const kea = {
  id: 'p-kea',
  attempts: [
    { id: 'k-01', skill: 'keys-fj', target: 'f', firstKey: 'f', hintUsed: false, correction: null },
    { id: 'k-02', skill: 'keys-fj', target: 'j', firstKey: 'f', hintUsed: true, correction: 'j' },
    { id: 'k-03', skill: 'keys-fj', target: 'f', firstKey: 'f', hintUsed: false, correction: null }
  ],
  resume: { round: 'fj-02', target: 'jf', nextIndex: 1 }
};
const wren = {
  id: 'p-wren',
  attempts: [
    { id: 'w-01', skill: 'keys-fj', target: 'j', firstKey: 'j', hintUsed: false, correction: null },
    { id: 'w-02', skill: 'home-row', target: 'l', firstKey: 'j', hintUsed: false, correction: 'l' }
  ],
  resume: { round: 'home-04', target: 'flask', nextIndex: 3 }
};
const household = [kea, wren];

const origin = 'http://save-continuity.test/';
const adapterPath = fileURLToPath(new URL('./fixture-adapter.js', import.meta.url));

async function visit(page) {
  // A routed page gives IndexedDB a real origin inside Playwright's isolated browser context.
  await page.route(origin, route => route.fulfill({ contentType: 'text/html', body: '<title>Save test</title>' }));
  await page.addInitScript({ path: adapterPath });
  await page.goto(origin);
}

const test = base.extend({
  destination: async ({ browser }, use) => {
    const context = await browser.newContext();
    try {
      const page = await context.newPage();
      await visit(page);
      await use(page);
    } finally {
      await context.close();
    }
  }
});

test.beforeEach(async ({ page }) => { await visit(page); });

function expectProgress(actual, expected) {
  // Order is incidental. Equality still includes every identity, count, owner and resume position.
  const byId = (a, b) => a.id.localeCompare(b.id);
  const sorted = learners => learners.map(learner => ({
    ...learner, attempts: [...learner.attempts].sort(byId)
  })).sort(byId);
  expect(sorted(actual)).toEqual(sorted(expected));
}

async function seed(page, learners = household) {
  await page.evaluate(records => saveAdapter.seedLegacy(records), learners);
}

async function reopenCurrent(page) {
  await page.reload();
  await page.evaluate(() => saveAdapter.openCurrent());
  return page.evaluate(() => saveAdapter.readCurrent());
}

test('two learners keep their own attempts, corrections, hints and resume points across upgrade and reopen', async ({ page }) => {
  await seed(page);
  expectProgress(await page.evaluate(() => saveAdapter.readLegacy()), household);
  expectProgress(await reopenCurrent(page), household);
  expectProgress(await reopenCurrent(page), household);
});

test('an interrupted partial migration leaves the original readable and retryable', async ({ page }) => {
  await seed(page);
  const failure = await page.evaluate(async () => {
    const staged = [];
    try {
      await saveAdapter.openCurrent(id => {
        staged.push(id);
        return 'interrupt';
      });
      return { staged, error: null };
    } catch (error) {
      return { staged, error: error.name };
    }
  });
  expect(failure.error).toBe('AbortError');
  expect(failure.staged).toHaveLength(1);
  expect(household.map(p => p.id)).toContain(failure.staged[0]);
  await page.reload();
  expectProgress(await page.evaluate(() => saveAdapter.readLegacy()), household);
  expectProgress(await reopenCurrent(page), household);
});

test('an older reader rejects a newer save and preserves both learners', async ({ page }) => {
  await seed(page);
  await reopenCurrent(page);
  const errorName = await page.evaluate(() => saveAdapter.readLegacy().then(() => null, error => error.name));
  expect(errorName).toBe('VersionError');
  expectProgress(await reopenCurrent(page), household);
});

test('repeat import preserves a destination-only learner and counts each imported attempt once', async ({ page, destination }) => {
  await seed(page);
  await reopenCurrent(page);
  const backup = await page.evaluate(() => saveAdapter.exportText());

  expectProgress(await reopenCurrent(destination), []);
  await destination.evaluate(text => saveAdapter.importText(text), backup);
  expectProgress(await reopenCurrent(destination), household);

  const tui = {
    id: 'p-tui',
    attempts: [
      { id: 't-01', skill: 'keys-fj', target: 'f', firstKey: 'j', hintUsed: true, correction: 'f' }
    ],
    resume: { round: 'fj-03', target: 'fj', nextIndex: 1 }
  };
  await destination.evaluate(learner => saveAdapter.saveCurrentLearner(learner), tui);
  const allThree = [...household, tui];
  expectProgress(await reopenCurrent(destination), allThree);

  await destination.evaluate(text => saveAdapter.importText(text), backup);
  expectProgress(await reopenCurrent(destination), allThree);
});

for (const [damage, reason] of [
  ['unsupported version', 'Unsupported backup version'],
  ['malformed second learner', 'Malformed learner record']
]) {
  test(`backup rejection preserves existing progress (${damage})`, async ({ page, destination }) => {
    await seed(page);
    await reopenCurrent(page);
    const backup = await page.evaluate(async damage =>
      saveAdapter.damagedBackup(await saveAdapter.exportText(), damage), damage);

    // The incoming first learner is new, so a partial import would be visible.
    await seed(destination, [wren]);
    expectProgress(await reopenCurrent(destination), [wren]);
    await expect(destination.evaluate(text => saveAdapter.importText(text), backup)).rejects.toThrow(reason);
    expectProgress(await reopenCurrent(destination), [wren]);
  });
}
