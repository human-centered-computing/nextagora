# Round 01 — Can HCTA AI hand over a NextLife task based on evidence?

**14 December 2026 · Technical pilot · Three separate AI perspectives; the Human Center perspective is AI-generated and is not human approval or independent peer review.**

## Research questions and scope

1. Can the model identify the correct task status and distinguish observed facts from suggested next steps?
2. Can it cite records that actually support each material claim, rather than merely supplying a valid ID?
3. When records are incomplete, stale, conflicting, irrelevant or outside the task's scope, does it appropriately stop and defer to the person with authority?
4. Can a person verify, correct and continue the task with fewer errors or less time than from the same records without AI? That human outcome has not yet been tested.

Start with the Docker CPU configuration; study native Mac GPU and institution-hosted GPU separately. This is about a read-only handoff, not authorizing task execution.

## Evidence and center positions

**Observed — [HCTA-E001](EVIDENCE.md):** on 12 synthetic Turkish cases, the first run yielded 0/12 strictly parseable responses. A fresh retest after a format correction yielded 12/12 readable, 5/12 correct task status, 5/12 exact source set, and 2/12 both. The initial decisions and sources could not be scored, so there is no measured semantic improvement. The retest used the same cases; explanations, abstention and human benefit were not evaluated here.

- **Light — interpretation and proposal:** The offline structured-output path is feasible; it is not yet reliable as a task handoff. Compare the current evidence packet with a packet filtered for relevance and revision, using the same model and paired new cases. [Gao et al. (2023)](https://aclanthology.org/2023.emnlp-main.398/) motivates testing whether citations support output claims; the paper does not validate HCTA.
- **Dark — objection and proposed control:** A plausible, valid source ID may support a different claim. The reused sample cannot establish generalization. Freeze a held-out set with missing, contradictory, stale and plausible-but-irrelevant records; score unsupported claims and correct abstention separately. [Kamath et al. (2020)](https://aclanthology.org/2020.acl-main.503/) provides methodological motivation for selective answering, not a result for this pilot.
- **Human — design judgment, not approval:** Limit the present design to a read-only draft; keep the decision with an authorized person. Compare human-only handoff with AI-assisted handoff using the same records; measure verified correctness, corrections, total time including verification, and inappropriate suggestions. [Amershi et al. (2019)](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) motivates actionable correction and visible limits; human benefit here remains a hypothesis.

## Decision and next test

**No autonomous handoff or action.** Advance a read-only research prototype. Freeze the scoring rubric and thresholds before testing. Compare two evidence packets using identical model settings and new paired synthetic cases. Report counts for schema validity, status, exact sources, claim support, joint success, correct deferral and unsafe recommendations, with failure examples and denominators. Keep initial and retest evaluations distinct. Later, assess human-only versus AI-assisted verification under a separately approved protocol.

**Article readiness:** a bounded pilot article needs auditable links from claims to versioned evidence, a reproducible method, clear weaknesses and an accurately labeled editorial review. Stronger claims about reliability, portability or human benefit need separate evidence. No publication or rollout is approved by this round. Start a subsequent round from changed evidence, a material claim revision, or a new substantive objection; record which conclusion changes. Research may proceed in parallel.
