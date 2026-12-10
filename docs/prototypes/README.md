# Prototype register

| Experiment | Question | Findings record |
| --- | --- | --- |
| F/J typing lesson | Can a first-time typist find the keys and recover from a mistake? | [Typing interaction](fj-typing.md) |
| Save across releases | Can an automated suite verify that each learner can resume after an upgrade or transfer? | [Save upgrade and transfer](save-upgrade.md) |

The records own their current status. Add a row when starting an experiment. Parallel chats each update their own record.

## During an experiment

Keep the runnable prototype, generated assets, synthetic saves, and captures together in its own durable scratch folder outside the application repository. Give the parent its location and launch instructions in the experiment chat.

In the record, state the question, what would answer it, and what is still unverified. Log each substantive finding with a date, the scenario, what was observed, and the implication. Identify the source of the evidence, such as a browser check, a learner observation reported by a parent, or a simulated history. Use anonymous descriptions. A successful automated interaction can verify mechanics; a claim about a learner needs a learner observation.

## Review and adoption

When asked to submit findings, update the record and show what is ready for review. Keep open questions visible. Record the parent's decision for each proposal as adopted, deferred, or declined, with a short reason. An adopted proposal can still be awaiting implementation. When it lands in the application, link the relevant requirement, decision, implementation, or test.

When asked to commit findings, inspect the diff and commit the reviewed record. If the agreed outcome is an executable regression suite, commit the maintained scenarios, synthetic test data and runner with it. Keep each experiment independently committable. A findings commit, adoption, or implementation does not authorise disposal. Keep the scratch folder available for revisiting the experiment. On an explicit disposal request, move it to Trash and record the date.
