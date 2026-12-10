# NextHuman: Principles and evaluation criteria for human–AI collaboration

[English](NEXT-HUMAN-CRITERIA.md) · [Türkçe](NEXT-HUMAN-CRITERIA.tr.md)

**How should people and AI work together while keeping people at the center?**

NextLife is the ecosystem. NextHuman frames how human–AI collaboration works and is evaluated; NextHumanAI is the specialized AI design that can support it. The unit of evaluation is the partnership, including decisions, responsibilities and actual human outcomes, not just a model. Module names indicate intended responsibilities, not live integration.

## Criteria reviewed so far

| Priority | How should it work? | What evidence would we use? | Trade-off | Human responsibilities | AI responsibilities | Related modules | Module roles |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | Protect ethics and human rights | Does the system avoid unnecessary data? Does it stop when a violation is possible? | More data can help solve a problem but can also compromise privacy; too little data may leave the problem unsolved. | Set rights protections and boundaries; review complaints. | Use only necessary data, flag risk and stop when needed. | NextEthics, NextHuman, NextRole, NextCouncil | NextEthics turns authorized decisions into rules and monitors compliance. NextHuman defines the framework, NextRole access bounds, and NextCouncil records authorized human decisions. |
| 2 | Explain work with evidence | Can we see the action, basis and unresolved uncertainty? | Too much detail can obscure the reason; too little can make it impossible to inspect. | Question the evidence and decide whether the explanation is sufficient. | Lead with the result and reason, with sources, records and uncertainty available for review. | NextHumanAI, NextAI, NextLog | NextHumanAI addresses explanation and evidence criteria; NextAI is the shared AI layer; NextLog supplies transaction records. |
| 3 | Enable independent audit | Can a separate reviewer verify action, authority and result? Does oversight work when the helper model is off? | More logs aid investigation but increase privacy risk; fewer logs can hide critical steps. | Review independently and seek correction or stop the action. | Supply records and evidence; do not treat self-explanation as independent proof. | NextCouncil, NextAudit, NextLog, NextHumanAI | NextCouncil handles independent human review and decisions; NextAudit verifies evidence; NextLog supplies records. NextHumanAI may organize evidence and flag gaps, not decide. |
| 4 | Start with a human need | Did affected people validate the need and success criteria before work began? | Fast consultation can miss those with the greatest need; broader listening takes time. | Listen and set priorities with those affected. | Organize perspectives and flag disagreement or missing voices. | NextVoice, NextAgora, NextRoadmap | NextVoice collects experiences, NextAgora opens discussion, and NextRoadmap turns validated needs into a plan. |
| 5 | Deliver a concrete human outcome | Could the person complete the task, and was the underlying need met? | Counts are easy to gather, but real outcomes take more work to verify. | Define success in advance and verify it with users. | Distinguish completed activity from a verified outcome. | NextProject, NextResult | NextProject defines the expected outcome; NextResult evaluates what happened. |
| 6 | Evaluate positive and negative effects on people | Lasting change? Who benefited, suffered harm or carried a new burden? | Speed today may undermine learning or independence later; focusing only on the long term can miss immediate benefit. | Choose meaningful effects with affected people and evaluate findings. | Surface changes and harm; distinguish correlation from causation. | NextVoice, NextResult, NextReport | NextVoice collects experience, NextResult evaluates effects, and NextReport states findings and limits. |
| 7 | Require informed human approval | Does the authorized person understand the decision? Does refusal stop the action? | Frequent approval prompts encourage reflexive consent; too few cut people out of important decisions. | Approve, refuse or request more information. | Present choices and consequences clearly, without pressure; do not proceed without required approval. | NextApproval, NextRole, NextCouncil | NextApproval tracks decisions, NextRole identifies who can decide, and NextCouncil handles cases requiring independent review. |
| 8 | Enforce authority limits | When authority is absent, out of scope or expired, is action blocked with no change to the target? | Strict limits can delay legitimate work; loose limits can permit unauthorized action. | Set scope and expiry; decide any justified exception. | Never extend its own authority; explain why it stopped and any permitted next step. | NextRole, NextApproval, NextAI, NextLog | NextRole defines authority and NextApproval records consent. Checks at the NextAI boundary are independent of the model; NextLog records blocks. |

## Pending detailed review

9. Genuine evidence: Does the source exist and actually support the claim?
10. Collaboration and reasoned dissent: Can the system raise errors and suggest alternatives?
11. Open purpose and non-manipulation: Is the goal declared, and are people free from hidden steering?
12. Learning and human development: When learning is the goal, can the person perform a new task without AI?
13. Inherently interpretable models: Can the model’s mechanism be inspected without relying on a post hoc explanation?
