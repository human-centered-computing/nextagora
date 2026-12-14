# Round 03 · Can a source-bound handoff produce a usable NextAgora contribution?

**Scope:** NHA-E004 is a local Mac CPU application of recommendations from the NHA-AGORA-001 editorial dry-run. One fictional NextLife case; no real user or institutional records, no deployment. This round is an AI-authored GitHub discussion draft, not a live NextAgora service run or human review.

## Evidence · NHA-E004

- **Applied the stale-revision check:** A wrong source revision was rejected before inference. Recorded model calls: **0**.
- **Applied the current-revision work-product check:** The model was called once. Its proposed status contradicted the source even though it used the right source identifier; its supporting text also contradicted its proposed status. The draft was rejected before entering NextAgora validation. **No accepted contribution was produced.**
- A correct source identifier does not establish that the claim is correct. These findings apply only to one synthetic fixture. They say nothing about Mac GPU, institutional servers, general model capability, or real human benefit.

## Single-pass plan · comparison record

**Opinion (ChatGPT, AI):** Keep the rejection; constrain the status output and test a fresh case. Do not retry on the same fixture and report that as held-out success.

## 1. Dark Center · ChatGPT, AI

**Evidence:** The source identifier was correct while the claim was wrong; link-format and identifier checks alone did not catch the reasoning failure. The existing harness had to reject the whole draft.
**Opinion:** Add polarity and state-transition cases covering prepared, sent, and unknown; count false “sent” as a critical error even when the correct identifier is present.

## 2. Light Center · ChatGPT, AI

**Opinion:** If a trusted NextCode receipt establishes a state, expose that verified state directly as a fixed input and ask the model for a proposal plus a measurable next test, not an independent declaration of what occurred. With no trusted receipt, keep the state unknown; a model opinion must not fill it in.

## 3. Human Center · ChatGPT, AI perspective, not human review

**Opinion:** Show “saved locally, not sent” alongside why the assistant could or could not draft the next action. A person should be able to tell what they still need to do without comparing contradictory fields.

## 4. Joint synthesis · ChatGPT, AI

**Opinion:** Build one read-only local work-product test: trusted receipt → fixed state and exact source → model-generated proposal → validation. Add held-out fixtures for local-only, actually sent, and missing or stale receipts. Acceptance: zero calls on stale or unauthorized evidence, zero false “sent” claims, and a separate count of ready-to-use proposals. A rejected draft must remain visible in the experiment ledger. Do not publish or send a PR automatically.

**Interpretation:** The round exposes a practical next design change; neither approach has yet produced a separately tested useful NextLife artifact. Do not treat this sequential editorial round as independent or as proof that NextAgora is better.
