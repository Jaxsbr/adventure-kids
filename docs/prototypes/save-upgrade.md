# Save upgrade and transfer

**Status** · Parent reviewed the prototype and adopted the continuity scenarios as repeatable tests on 11 December 2026. The six repository tests pass against a synthetic IndexedDB adapter. Application persistence is pending.

**Question** · Can two learners return to their own next character with their practice history intact after a release upgrade, a failed upgrade and retry, or a file transfer?

**Pass condition** · Reopen IndexedDB at each checkpoint. Compare both profiles, every attempt ID and its owner, the recorded first-try and hint values, and each resume position against the synthetic v1 fixture. After an interruption the original v1 schema and records must reopen. Importing the same file twice must add zero records on the second import. [Progress across releases and backup requirements](../../PRD.md#profiles-storage-and-parent-insight)

## Findings · 11 December 2026

Two fictional learners shared the source save. These values were read back after the v1 save, normal upgrade, rollback, retry, first import and repeat import. The character number is one-based in this table.

| Profile | Observed attempts | Observed resume |
| --- | --- | --- |
| Kea · `p-kea` | 3 · `k-01`, `k-02`, `k-03` | Round `fj-02`, typing `jf`, next character 2 (`f`) |
| Wren · `p-wren` | 2 · `w-01`, `w-02` | Round `home-04`, typing `flask`, next character 4 (`s`) |

| Scenario | Browser observation | Implication |
| --- | --- | --- |
| V1 save and normal upgrade · **PASS** | Each v1 attempt and its resume position were saved in the same write transaction. After a browser restart, v2 moved both embedded histories into separate profile, attempt and resume stores. Reopening v2 returned all five attempts and both positions above. Kea’s hinted attempt `k-02` still recorded a first-try miss. | This schema change preserved both position and underlying practice evidence. |
| Interrupted upgrade and retry · **PASS** | Inside the upgrade transaction, the old store had been removed and all of Kea’s new write requests had succeeded. An explicit abort at that point produced `AbortError`. Reopening found version 1, its sole original store and both complete original records. After another browser restart, retry reached version 2 with the same five attempts and two positions. | A failed partial copy left the original save available for retry. |
| Export and fresh import · **PASS** | The source downloaded an export-format-v1 JSON file from its v2 database. A separate Chrome user-data directory opened the same loopback origin with an empty destination. File preview showed Kea (3) and Wren (2). Import inserted 2 profiles, 5 attempts and 2 resume records. All matched the source fixture. | The file alone carried enough information to reconstruct both learners’ histories and positions in this schema. |
| Repeat import · **PASS** | After closing and reopening the destination browser, selecting the same file again matched all 2 profiles, 5 attempts and 2 resume records by stable ID and content. The import inserted zero records across all three stores. | Repeating this transfer preserved each attempt exactly once. |

**Evidence source** · Automated interactions in headless Google Chrome 158.0.8127.108 on macOS using native IndexedDB. The source and destination used separate browser profiles on the same computer. The single-page replay also passed all eight displayed checkpoints twice from a local file. Full expected and observed records, migration traces and import counts are in the scratch evidence.

## Run the repository tests

From the repository root, use Node.js 20 or newer and npm. Install the locked dependency and its matching browser once, then run the suite.

```sh
npm ci
npx playwright install chromium
npm test
```

To run just this suite as the project grows, use `npm test -- tests/save-continuity`. Playwright creates isolated browser contexts and serves the test page in memory. The transfer passes only the exported backup text into a fresh context.

**Repository check · 11 December 2026** · Six tests passed using Playwright 1.66.0 and its Chromium headless shell on macOS. They compare complete per-learner histories, including distinct attempt IDs, first responses, hints, corrections and resume points. One test aborts a native version-change transaction after a learner’s writes succeed, reopens with the legacy reader and retries the upgrade. Other checks cover reopening, transfer and repeat import. An older reader refused a newer save and both profiles remained readable. Unsupported backup versions and a malformed second learner each left the existing destination profile intact and added no incoming profile. [Executable scenarios](../../tests/save-continuity/save.spec.mjs)

### Independent review · 11 December 2026

A clean install of commit `5f0cbed` passed all six tests. In a disposable copy, the reviewer changed a successful import to clear both destination stores before restoring the backup. All six tests still passed. The fresh-transfer and repeat-import checks therefore establish the final contents for an empty or identical destination. They leave open what happens to progress acquired on the destination between imports.

The revised test saves a third learner on the destination after the first import. It checks all three histories and resume points before and after importing the original backup again. Repeating the destructive-import experiment in a disposable copy now fails the final assertion because the third learner is missing. Conflicts between two saves for the same learner remain open until the pilot has real saves.

## Replay the reviewed prototype

The working folder is `../work/adventure-kids-prototypes/save-upgrade/` from the repository root.

1. Open `index.html` in Chrome and select **Run all cases**. The two learner columns show the attempt IDs and next character at every checkpoint. Expand **Checkpoint evidence** to inspect the stored rows and transaction results.
2. To try a file handoff, select **Export normal save** after the run. Open the same page in a fresh browser profile and select **Start empty transfer**. Under **Import a prototype backup**, choose the downloaded JSON, inspect the two-profile preview and select **Import backup**. Select **Import backup** once more to see the repeat result.
3. To reproduce the automated browser restarts and file transfer, run `python3 replay.py` in the working folder on this Mac. It uses the installed Python Playwright package and Google Chrome. Find the latest observations, downloaded backup and screenshot under `evidence/`.

A replay resets only the prototype’s named normal, retry and transfer databases. The scratch folder retains the runnable experiment, fixture and captures.

## Limits and open questions

- The interruption was an explicit transaction abort after successful writes. An abrupt process kill, power loss or a second tab holding the old database open remains untested.
- How should a parent handle an older backup when the destination already has newer attempts or a different resume position? The repeat-import case covers the identical file.
- The repository suite exercises one synthetic migration in Chromium. Connect it to the pilot’s real adapter, preserve a fixture for each released save format, and verify recovery in the app. Other browser engines remain untested.
- The resume comparison reads the stored next character. Whether a parent can complete the transfer unaided, or a child recognises where to continue in a lesson, still needs direct observation.

## Decisions and adoption

**Adopted · 11 December 2026** · The parent requested an executable regression suite so changes to persistence can be checked against the observed continuity promises. The scenarios now live in the repository. The synthetic learner content, store layout, version numbers and backup encoding are test scaffolding. The pilot’s storage design and the policy for conflicting progress remain open.

When the pilot has persistence, bind the same observations and migration interruption point to the real adapter. The current adapter lives entirely under tests. [Fixture adapter](../../tests/save-continuity/fixture-adapter.js)
