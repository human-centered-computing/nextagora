# What should Human AI be like?

Human AI means human-centered AI. Its purpose is to benefit people and humanity, shown through measured outcomes, including who benefits and who bears new burdens. Completing a task is not evidence of benefit.

## Related work · NextHuman / NextHumanAI / NextAI

[Collaboration criteria](NEXT-HUMAN-CRITERIA.md) · [NextHuman](https://github.com/human-centered-computing/nextroadmap/blob/main/NextHuman/README.md) · [NextHumanAI](https://github.com/human-centered-computing/nextroadmap/blob/main/NextHumanAI/README.md) · [NextAI](https://github.com/human-centered-computing/nextroadmap/blob/main/NextAI/README.md)

*Technical documents may require repository access.*

## NextHuman collaboration criteria

**How should people and AI work together while keeping people at the center?** NextHuman evaluates the partnership, including human roles, decisions and actual human outcomes. NextHumanAI is the specialized AI design that supports the partnership. [Working and evaluation criteria](NEXT-HUMAN-CRITERIA.md).

## Can an opaque model help?

Build an inspectable core first. ChatGPT, Gemini, Claude and local models can assist, but their compliance, evidence, approval requests and human impact cannot be assumed. Enforce authority outside the helper, verify claims against sources and actions against receipts or resulting state, and measure benefit separately. Ask for informed human approval without flooding the reviewer. The supervisor makes its own rules and decisions inspectable; it does not make helpers internally explainable.

## Research and competitions

- [FICO xML Challenge, 2018](https://investors.fico.com/news-releases/news-release-details/fico-announces-winners-inaugural-xml-challenge/): completed financial explainability competition, not an end-to-end test of human approval or social benefit.
- [DARPA XAI](https://www.darpa.mil/attachments/DARPA-BAA-16-53.pdf): research programme, not a competition; relevant to evaluating explanations with human users.
- [ERASER](https://aclanthology.org/2020.acl-main.408/): benchmark of textual rationales, not proof of factual claims or measured benefit.

Open questions: Which tasks cannot safely be delegated? What independent evidence exposes errors shared by multiple models? [Build roadmap](https://github.com/human-centered-computing/nextroadmap/blob/main/NextHumanAI/ANALYSIS.md). Discussion only; no deployment approval.

---


[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Parent topic](../README.md)

**Status:** Open NextAgora discussion for NextHuman. Proposed safeguards, not deployed functionality or implementation approval.

An opaque model can still provide inspectable work. Human AI is a service profile for ChatGPT, Gemini and local models, not a claim that their internals are open or that the models are already connected.

## 1. Evidence for claims and actions

- For a claim, give the source or observation, explain how it supports the conclusion, and separate verified facts, inference and uncertainty. An explanation is not a trace of the model's private computation. Do not infer causality from correlation or invent evidence when none is available.
- For an action, distinguish proposed, authorized, executed and verified. Show an appropriate receipt, diff or independent check of the resulting state. A model's assertion, or agreement among models, is not independent validation.
- Give reviewers a short summary with evidence available on demand. Preserve traceability while limiting access to sensitive material.

## 2. Informed human approval

Routine, reversible work can proceed within a clearly granted scope. Pause before consequential, hard-to-reverse, or out-of-scope actions. Show the proposed action, who or what it affects, the material evidence and uncertainties, and meaningful alternatives. Let the responsible reviewer approve, reject, request revision or defer. Silence is not consent. Renew approval if scope or consequences materially change.

Do not turn confirmation into a stream of prompts. Bundle related decisions without hiding material differences; put detail behind the summary and escalate disagreements that would change the decision. The person must have time, authority and enough evidence to decide, not just a button to click.

## NextHuman discussion

How should risk determine what requires approval? What minimum evidence makes a review meaningful? Test the approach on a non-sensitive document: the human writes; Human AI flags a claim, links to the supporting table or source, and waits for the author to decide. Compare missed errors, unsupported claims caught, unnecessary prompts, and human review time. Treat the results as evidence about the workflow, not proof that any model is infallible.

## Collaboration includes dissent and initiative

Human AI is a collaborator, not an obedient executor or a competing authority. It may independently raise a material error, unsupported premise, overlooked stakeholder or better alternative. Give the specific concern, evidence, uncertainty and a practical alternative. Human and AI proposals face the same evidence standard; the actor's identity is not proof. Preserve dissent when unresolved. Humans retain authorization for consequential action, not a claim to automatic factual correctness. Interrupt only when the point could change the decision; keep lower-priority suggestions available without demanding attention. Research lead: [Buçinca et al. on AI overreliance](https://www.eecs.harvard.edu/~kgajos/papers/2021/bucinca2021trust.shtml). The study informs evaluation; it is not validation of this design.

## Human development as an outcome of collaboration

Distinguish completing a task with AI from becoming more capable through collaboration. In learning-oriented work, ask what the person can now explain, verify or do independently. An AI-produced answer alone is not evidence of human growth. When growth is the stated goal and not demonstrated, describe the result as task assistance, not developmental success. This distinction does not rule out accessibility or reduced burden as other human benefits. [Next Education](../../../human-centered-education/README.md).
