# adventure-kids

## Where to look

- For audience, module boundaries and what counts as evidence of learning, read [Purpose and modules](PRD.md#purpose).
- For typing and difficulty changes, read [Touch typing](PRD.md#first-module--touch-typing) and [Adaptive placement](PRD.md#adaptive-placement-and-practice).
- For spelling, meaning, word eligibility or audio, read [Word learning](PRD.md#second-module--spelling-and-word-meaning) and [Shared vocabulary](PRD.md#shared-vocabulary-and-recorded-audio).
- Before changing saves, deployment assumptions or parent statistics, read [Profiles, storage, and parent insight](PRD.md#profiles-storage-and-parent-insight).
- When choosing an experiment, read [Delivery and validation](PRD.md#delivery-and-validation). When running one, submitting findings, recording adoption, or considering disposal, follow the [prototype register](docs/prototypes/README.md).

## Documentation

Keep intended behaviour and pending product work in the PRD. Update the relevant section when a requirement changes. Describe shipped behaviour in the implementation and its tests. Add a short, linked operating guide when someone needs instructions to perform a real task.

When an architectural choice would be costly to reverse or its rationale is hard to infer, record the dated decision, reason and consequence under `docs/decisions/`. Add a descriptive link here with the first record. Mark superseded decisions with a link to their replacement. Keep implementation comments local to the constraint they explain.

## Experiments and learner data

Give each experiment its own scratch folder outside the repository and one durable findings record. Preserve its working materials until the user explicitly asks to discard them.

Use synthetic learners and saves in examples, fixtures, screenshots and commits. Real learner profiles and exported progress belong with the household. Treat existing saves as user data from the first pilot with real progress.
