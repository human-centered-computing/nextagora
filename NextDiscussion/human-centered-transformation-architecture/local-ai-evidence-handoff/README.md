# Can a local AI hand over a project without inventing evidence?

**Discussion draft · Human-Centered Transformation Architecture · 14 December 2026**

The question is not whether a local AI can write a fluent report. It is whether another person can take over a project using that report, trace each important claim to the right project record, and know when a decision still needs a human.

## Three profiles, one evaluation

| Profile | Intended use | Current evidence |
| --- | --- | --- |
| Portable Docker, CPU | A starting point that does not require a GPU | Qwen3 1.7B Q8_0 completed one pilot and one protocol retest on a Mac in an internal Docker network with no host port. |
| Native Mac, GPU | Use the machine's local GPU where supported, with a CPU comparison | Not benchmarked. GPU compatibility and output quality are not assumed. |
| Institution-hosted GPU server | Test a higher-capacity model under institutional control | Not benchmarked. No server winner is claimed. |

## What happened

A small evaluator used 12 synthetic Turkish handoff cases. It checks both the status and the exact supporting document IDs. In the first run all replies began with a runtime marker that prevented strict JSON parsing. A narrowly scoped adapter fix removed just that empty marker. A fresh run with the same model and cases produced 12/12 readable replies, but only 2/12 matched both the expected status and source set. Decision and exact source accuracy were each 5/12. No out-of-packet source IDs appeared in the parsed retest; this does not mean cited documents were relevant or the explanations correct. Those explanations still need human assessment. This was a formatting fix, not training or a measured semantic improvement.

## Three questions for discussion

- **Light:** Which tasks can a small offline model already help with without claiming to make a reliable decision?
- **Dark:** How should we catch a fluent answer that cites a real but irrelevant record, or treats an unapproved action as approved?
- **Human:** Can someone independently verify the decision, correct the answer and continue the work? What evidence would make that handoff trustworthy?

Next: separate development examples from the held-out set; compare the three profiles on matched cases, and measure usefulness through a human review of provenance, uncertainty, and decision boundaries. The discussion contains aggregate synthetic results only. No institutional record, conversation transcript, or private implementation path is shared.
