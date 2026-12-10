# adventure-kids

Product requirements · 11 December 2026

## Purpose

Build a browser-based learning app for children in New Zealand school Years 1–7. Start with touch typing. Add spelling recognition and word meaning as a second module, with occasional opportunities to spell independently. Each learner has a local profile and can start either module. A household can share one laptop.

**Typing is a place to discover words.** A child who has never encountered *flask* can copy it as soon as its keys are available, hear it pronounced, and finish the challenge successfully. There is no question about its meaning at the end of the round. Later, the word module can draw on that encounter. It still needs its own evidence of what the child understands.

The design should remain enjoyable from first keyboard use through confident use of letters, numbers, and punctuation. Choose themes and words that can interest an older beginner as well as an early reader. Place learners by their responses in each module. The parent should be able to see what each child can now do independently, where help still matters, and what would be worth practising together.

## How the modules fit together

| Component | Responsibility |
| --- | --- |
| Child profile | Holds preferences, optional parent adjustments, and a separate learning history for each module. Switching children resumes each child's own session. |
| Shared word library | Supplies reviewed words, pronunciations, meanings, examples, and teaching notes. A single word can support several activities. |
| Shared encounter history | Records which word a child saw or heard, in which activity, and when. It helps another module select something familiar. |
| Typing | Selects targets by keys and character sequences, teaches finger placement, and assesses keyboard accuracy and fluency. |
| Word learning | Selects targets by spelling pattern and meaning. Tracks spelling recognition, vocabulary understanding, and independent spelling separately. |
| Parent view | Presents observations and examples across modules, with a suggested next activity and the evidence behind it. |

Each module can use a word first. A child can open word learning before ever using typing. Likewise, the typing selector can choose a word with no previous encounters or literacy results. Additional modules should be able to use the same library and contribute their own evidence without changing either module's progression.

## First module · Touch typing

**Core activity.** Show a character, short sequence, word, or sentence. Keep it visible while the child types. Highlight the current character and its key on a keyboard diagram. During instruction, show the hand and finger to use. After a complete word, play its recorded pronunciation and offer replay. Letter drills can use a quiet completion cue. The goal for a word is an accurate copy. Asking for a definition or spelling it from memory belongs to a separate activity.

**Teaching sequence.** Begin with the F and J landmarks and index fingers. Introduce the remaining home positions in small groups, followed by G and H, then upper- and lower-row reaches. Introduce Space for phrases, Shift for capitals, and progressively cover digits, comma, full stop, apostrophe, quotation marks, and common sentence punctuation. Teach punctuation in meaningful text once its keys are available. Space, Shift, and punctuation count as prerequisites when generating a target. A software prompt can teach finger placement; a parent can observe whether the child uses it.

**Content selection.** Early practice can use letter sequences while the available keys support few real words. As the set grows, mix familiar words with interesting new ones. Choose word length and keyboard movement separately from vocabulary familiarity. In a round introducing a key, favour short targets with one new reach. In a word-discovery round, favour comfortable keys so the child can look at the word, hear it, and move on. The same word can be eligible for one child's typing session before it is eligible for the other's.

**Feedback and play.** Start untimed. A wrong key leaves the target in place, shows the intended key, and lets the child continue from that character. Retain the first attempt for measurement and acknowledge the successful correction. Rotate short drills, visible words, and an optional asteroid challenge using familiar keys. In the arcade activity, an accurate sequence clears an asteroid. Offer pause, sound replay, and a calm practice mode. Introduce timing only after the child shows control of the relevant keys and chooses the faster mode. A missed asteroid affects the round score only.

**Session shape.** Aim initially for five to ten minutes, with natural stopping points after each short round. Vary the words, order, and presentation while practising the same movement. Let the child stop early and resume. Record accuracy by key and first attempt, corrections, use of visual cues, and, once useful, typing pace on familiar text. A copying score contributes only to typing progress.

## Adaptive placement and practice

Each profile starts each new module with a short, easy practice assessment. Present the same controls and feedback used in ordinary play. Sample several items per skill, including a fresh example. A child who succeeds independently throughout can sample the next group immediately and skip repetitive introductory rounds. After a difficult probe, begin practice with the last comfortable group and reintroduce the harder skill in small doses. The parent can adjust the starting point separately in each module.

Use a rolling mix of **comfortable practice**, **review from earlier sessions**, and **small trials of the next skill**. Evaluate the trials separately. Nine easy words can hide a difficulty with the only word containing a new key. Similarly, success recognising a spelling can coexist with difficulty producing it.

| What happens | How the next round changes |
| --- | --- |
| Familiar work is consistently accurate | Offer the next skill in about one target out of ten. Keep the other targets varied. |
| The child handles several different trial items independently | Increase the trial share gradually, for example from 10% to 25%, then 50%. Let confident learners advance within a session. |
| The child needs help or misses two trial items close together | Insert successful familiar items, show one worked example, and return later with an easier version of that trial. Preserve progress on other skills. |
| A practised skill is accurate on a fresh item in a later session | Move it into occasional review. If later recall is shaky, bring that skill back more often. |

These percentages and session lengths are **initial tuning choices**. For the first pilot, try increasing the trial share after three independent successes on distinct trial items. A corrected repeat of the same item cannot supply all three. Do not use speed to place a beginner or penalise a pause to listen. Give each session a mix of short-term success and enough fresh attempts to find the learner's current edge.

Before tuning with the children, simulate at least four histories: a beginner who repeatedly misses one new key, an experienced typist who answers everything correctly, a fluent reader who is new to typing, and a child who recognises spellings but struggles to produce them. Check for quick placement, gradual increases in difficulty, a return to comfortable practice after misses, and independence between skills.

## Second module · Spelling and word meaning

Start with three activities. Each has its own record of first attempts, hints, and later success. Begin with concrete familiar words, then probe harder sound–letter patterns, word parts, multiple meanings, or meanings inferred from context. Use observed responses and parent adjustments to choose difficulty.

| Activity | Child experience | Evidence |
| --- | --- | --- |
| Hear and choose a spelling | Hear a word, replay it if needed, and choose among a few plausible written forms. After an error, show the correct form and explain the relevant pattern. Use a spoken sentence when a word has a homophone. | Can recognise this spelling or pattern among alternatives. |
| Read and choose a meaning | Read a word and choose a matching picture, action, or short definition. Later, use the word in a fresh sentence and ask which meaning fits. Offer audio support and record when it was used. | Can identify the meaning under the recorded conditions. |
| Hear and build a fresh word | After some successful recognition practice, give an untimed word using the same pattern. For example, after working with *unpack* and *unlock*, say *unzip* and let the child assemble it from letter tiles. Include enough tiles for repeated letters and plausible alternatives. Offer a hint after the child has had a chance to try. | Can produce a spelling from a bounded set of letters without seeing the answer or needing keyboard fluency. A later paper or free-writing sample gives stronger evidence of independent transfer. |

The module can pick a word first heard in typing, revisit a known pattern with an unfamiliar word, or introduce entirely new vocabulary. Extend the vocabulary range through words with multiple meanings and clues drawn from sentences. Understanding a connected passage or supporting an inference with evidence will need a later activity with actual texts.

## Shared vocabulary and recorded audio

Give every word a stable ID, display spelling, audio reference, sense or senses, and relevant spelling-pattern tags. Derive its required typing characters from the exact displayed target. Add definitions, examples, reviewed distractors, explanations, or images when the activity requires them. A word with a reviewed spelling and audio file can ship in typing while its meaning questions are still being prepared.

The parent can seed the library with interesting words or patterns noticed at home. Prepare a small pack, generate audio outside the app, listen to it in context, and ship it as static files alongside a word manifest. Prefer NZ spellings and locally appropriate pronunciation. Check ambiguous pronunciations in example sentences. Reuse approved clips across modules. Before releasing a pack, check that every enabled activity has its required assets, all offered answers fit the prompt, and every typing target uses the permitted characters. Keep a few fresh examples in reserve for later checks.

## Profiles, storage, and parent insight

The first release should fit on GitHub Pages. Serve the app, word packs and audio as static files. A GitHub Actions workflow can build and publish them when deployment is needed. Keep learner records on the device and calculate parent statistics there. IndexedDB is the recommended browser database for profiles, practice attempts and session state. A hosted database becomes worth reconsidering if automatic cross-device sync becomes a requirement. GitHub Pages is available for public repositories on GitHub Free. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)

**Progress across releases.** Give profiles, attempts, words and skills stable IDs. Save each attempt and its resume position together. Reopening or retrying a completed round must count the result once. Keep observed results, including whether a hint was used, so changing the difficulty rules can adjust the next challenge while preserving what the learner has already done. If a word leaves the active pack, its past attempts still belong in the history.

Version saved data and exports independently of app releases. A new release must open saves from every previously shipped format. Migrate only when the format changes, and commit the upgrade as a single transaction. If migration fails or an older app encounters a newer save, preserve the existing records and offer recovery. Before deploying a storage change, exercise it against a synthetic save from each released format. Check that both profiles resume correctly and their attempt counts survive an interrupted upgrade and retry.

**Backup and transfer.** Provide file export and import from the first pilot that keeps real progress. Browser storage is tied to the browser profile and site origin, and clearing site data can erase it. An export lets a parent restore progress or carry it to another laptop. Validate an import before writing, preview which profiles it affects, and recognise attempts already present if the same file is imported twice. A local parent PIN separates the settings from ordinary play on a shared laptop. [Browser storage and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)

The parent view opens on one child and shows recent practice, success on fresh items, hint use, recurring difficulties, and a concrete next step. Show counts beside percentages and distinguish untried skills from skills that need support. Example: “J was accurate on 8 of 8 first presses. K was accurate on 2 of 5. Try another short J/K round.” A separate entry can say “Heard *flask* in typing twice. Meaning has not been checked.” Personal bests can make play enjoyable; parent conclusions need the underlying attempts.

Content selection and scoring can use explicit, inspectable rules in the browser. Prerecorded audio covers pronunciation. AI may help the parent draft content for review outside the app. The first release can run without a live model, a child's data leaving the browser, or an API credential on the laptop.

## Delivery and validation

Run small experiments to answer one question each. Observe a learner for questions about the typing interaction. Verify save continuity with repeatable automated scenarios. These can proceed in parallel. See the [prototype register](docs/prototypes/README.md) for the evidence and decisions behind each experiment.

| Area | Question to resolve | Evidence to take forward |
| --- | --- | --- |
| Typing interaction | Can a first-time typist find F and J, follow the finger cue, and recover from a wrong key? | Observe a short untimed round. Note which cue worked and where a learner needed an explanation. |
| Progress across releases | Can learners continue after an update or a transfer? | Automate checks for separate learner histories, resume points, rollback and retry, and repeat import. Start with illustrative saves. Run the same learner-facing checks against the first pilot's actual save and restore operations, then keep a representative fixture from each shipped format. |
| Adaptive practice | Can a child advance quickly and still recover when one key is difficult? | Replay the four learner histories above. Inspect the actual sequence of targets after successes and misses. |
| Parent insight | Can a parent choose tomorrow's activity from the evidence? | Show a single summary built from synthetic attempts. Ask the parent which key to practise next and why before revealing the suggested activity. |
| Vocabulary discovery | Does copying a new word and hearing it make for a satisfying round? | Try a handful of home-row words and reviewed clips. Verify that discovery adds exposure and leaves spelling and meaning open for assessment. |

Integrate the proven behaviours into a small typing pilot with two local profiles and exportable progress. Compare first-session performance with fresh examples using the same keys a few days later. Then experiment separately with asteroid pacing and with each of the three word-learning activities. Use an off-screen spelling or reading sample to check what the learner can carry into another setting.

The decision after the pilot is whether the children want to return, whether a new skill holds up on a fresh example, and whether the parent view helps select the next useful practice. Those three observations matter more than a large library or a high game score.
