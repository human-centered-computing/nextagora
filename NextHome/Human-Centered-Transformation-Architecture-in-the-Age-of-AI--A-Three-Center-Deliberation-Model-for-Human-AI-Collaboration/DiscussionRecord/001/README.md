# NH-001 · 001

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [DiscussionRecord](../README.md) · [References](References/README.md) · [Evidence](Evidence/README.md)

**2026-12-11 (UTC).** Open: three opening positions and a cross-challenge recorded. No experiment, measured human benefit or human approval.

Does three-center deliberation give a human researcher more traceable evidence, more meaningful alternatives and a clearer assessment of human consequences than a single AI answer?

AI-generated contribution: one ChatGPT-based assistant simulated all three roles over the same starting source pack; this is not three independent models or independent peer review. The record contains no participant data or new measurements.

- [Light Center](https://github.com/human-centered-computing/nextagora/blob/e52602dbf15a77245e05f6e8e51145b0fb419f70/NextHome/LightCenter/README.md) · LC-001
- [Dark Center](https://github.com/human-centered-computing/nextagora/blob/e52602dbf15a77245e05f6e8e51145b0fb419f70/NextHome/DarkCenter/README.md) · DC-001
- [Human Center](https://github.com/human-centered-computing/nextagora/blob/e52602dbf15a77245e05f6e8e51145b0fb419f70/NextHome/HumanCenter/README.md) · HC-001
- [Topic revision](https://github.com/human-centered-computing/nextagora/blob/e52602dbf15a77245e05f6e8e51145b0fb419f70/NextHome/Human-Centered-Transformation-Architecture-in-the-Age-of-AI--A-Three-Center-Deliberation-Model-for-Human-AI-Collaboration/README.md)

## LC-001 · Light Center
**Position:** Evaluate full support for material claims and citation relevance separately, not how many references appear. R01 provides a concrete starting rubric; adapt it for human spot-checking. **Unknown:** The rubric does not show that three-center discussion improves research. **Challenge to Dark:** What comparison rules out an advantage from spending more compute or writing longer answers?

## DC-001 · Dark Center
**Position:** R02 found gains on some reasoning/factuality benchmarks; R03 found debate did not reliably outperform strong prompting alternatives. These are different comparisons, not a clean contradiction; neither directly tests research preparation. **Hypothesis:** Any apparent gain here could come from compute, longer answers, or prompting rather than distinct roles. **Challenge to Light:** Would citation gains survive adding a strong one-model self-review condition?

## HC-001 · Human Center
**Position:** Better-looking output is not necessarily better human judgment. R04 found that some interventions reduced overreliance in its task but incurred acceptability and effort trade-offs; this is not NH-001 evidence. **Proposal:** Measure time to review, acceptance of deliberately unsupported assertions, detection of meaningful alternatives and the ability to explain, change or reject the recommendation. Where learning is a goal, add a fresh case without AI. **Challenge:** Do gains survive without burdening the researcher or suppressing dissent?

## Cross-challenge (X-001)
Light accepts a strong comparator and separates citation relevance from coverage of key claims. Dark keeps the compute and answer-length objection open; if matching both is infeasible, report actual usage rather than calling it matched. Human asks for an explicit burden measure and for a short, reviewable brief with dissent visible. A balanced pilot is a proposal, not a result.

**Candidate test (not run):** A: direct single answer; B: one model with structured self-review and the same output schema; C: same model in three roles with a response round. Use the same source pack, task, output format and comparable resource ceiling; log actual tokens, time, model settings and output length. Predefine sound claim coverage, citation support and meaningful alternative criteria. Have independent human readers label masked outputs in randomized order where feasible; begin with synthetic document cases. Assess time and false acceptance separately. If C does not improve evidence or alternatives against B, or its review burden offsets the benefit, do not claim superiority. Keep these thresholds open for human agreement before testing.
