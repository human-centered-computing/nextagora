# Can Human-Centered Transformation Architect AI take over a NextLife task using the right evidence?

**Discussion draft · Human-Centered Transformation Architecture · 14 December 2026**

**Research question:** Can the AI identify where a NextLife task stands, propose a next step grounded in the right records, and state when evidence is insufficient and the decision must stay with a human?

The question is not whether a local AI can write a fluent report. It is whether another person can take over a project using that report, trace each important claim to the right project record, and know when a decision still needs a human.

## Draft introduction for discussion

In a NextLife task handoff, a useful report must do more than sound plausible: its choice of next step must be traceable to records the recipient can check. Research on [citation-supported generation](https://aclanthology.org/2023.emnlp-main.398/) motivates testing support rather than the mere presence of a citation. Work on [selective answering](https://aclanthology.org/2020.acl-main.503/) motivates measuring when a system should decline to answer, and [human–AI interaction guidelines](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) motivate making limitations visible and supporting human correction. This pilot applies these ideas to a bounded NextLife task: identify the task status, cite the relevant records, and defer when there is not enough evidence. Its initial synthetic results motivate a stricter evaluation, not deployment.

Use the [article evidence file](EVIDENCE.md) before discussing a claim. Recheck whenever evidence or a claim changes and before moving the discussion to NextArticle.

## Three profiles, one evaluation

| Profile | Intended use | Current evidence |
| --- | --- | --- |
| Portable Docker, CPU | A starting point that does not require a GPU | Qwen3 1.7B Q8_0 completed one pilot and one protocol retest on a Mac in an internal Docker network with no host port. |
| Native Mac, GPU | Use the machine's local GPU where supported, with a CPU comparison | Not benchmarked. GPU compatibility and output quality are not assumed. |
| Institution-hosted GPU server | Test a higher-capacity model under institutional control | Not benchmarked. No server winner is claimed. |

## What happened

A small evaluator used 12 synthetic Turkish handoff cases. It checks both the status and the exact supporting document IDs. In the first run all replies began with a runtime marker that prevented strict JSON parsing. A narrowly scoped adapter fix removed just that empty marker. A fresh run with the same model and cases produced 12/12 readable replies, but only 2/12 matched both the expected status and source set. Decision and exact source accuracy were each 5/12. No out-of-packet source IDs appeared in the parsed retest; this does not mean cited documents were relevant or the explanations correct. Those explanations still need human assessment. This was a formatting fix, not training or a measured semantic improvement.

## Evidence for discussion

- [HCTA-E001: public aggregate results (JSON)](https://github.com/human-centered-computing/nextarticle/blob/f747c10f84a9812417bc696177a1b6529e56367e/docs/hcta-local-handoff/evidence.json) — first run, diagnostic regrading and fresh retest. The diagnostic regrading is not a separate model run. In the fresh retest, 12/12 replies were readable, but only 2/12 got both the status and exact sources right.
- [Internal AI critique and limits](https://github.com/human-centered-computing/nextarticle/blob/f747c10f84a9812417bc696177a1b6529e56367e/docs/hcta-local-handoff/review.md) — explains corrections and untested claims. This is not independent human review.

These are revision-pinned, publicly readable GitHub files from an unpublished pilot. The aggregate is not a raw experiment log or an independent replication. Private evidence is not linked or copied here.

## Three questions for discussion

- **Light:** Which tasks can a small offline model already help with without claiming to make a reliable decision?
- **Dark:** How should we catch a fluent answer that cites a real but irrelevant record, or treats an unapproved action as approved?
- **Human:** Can someone independently verify the decision, correct the answer and continue the work? What evidence would make that handoff trustworthy?

Next: separate development examples from the held-out set; compare the three profiles on matched cases, and measure usefulness through a human review of provenance, uncertainty, and decision boundaries. The discussion contains aggregate synthetic results only. No institutional record, conversation transcript, or private implementation path is shared.

## Before moving to NextArticle

- Freeze a held-out set and score task status, exact sources, and appropriate abstention separately; report the joint pass rate as well.
- Check every publication claim against a specific record. Treat native Mac GPU, institution-hosted GPU, explanation quality and human benefit as unmeasured unless separately tested.
- Record objections and responses here. Any unresolved problem with evidence provenance, unsupported claims, or human decision boundaries goes back for revision. Label the eventual editorial review according to who actually performed it.

## Deliberation record

- [Round 01: three-center analysis, decision and next test](ROUND-01.md)
- [Round 02: evidence packet comparison](ROUND-02.md)

- [Round 03: stale-version stop and rejected local contribution draft](ROUND-03.md)
