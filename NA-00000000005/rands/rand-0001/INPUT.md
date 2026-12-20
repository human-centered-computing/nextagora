# Measuring Human Benefit Across NextVote, NextVoice and NextSupport

## Scope and current evidence

This is one design discussion, not a live survey, rollout, measured impact, or reward decision. NextVote separates consultation from formal decisions; a yearly per-module benefit survey is a proposed consultation. NextVoice records feedback and solution review and supports optional 1–10 beneficiary ratings in the documented workflow; that is self-report, not independent causality. NextSupport provides institution-scoped help based on approved guides; a successful response, a read guide or a completed legacy ticket does not establish user benefit. No existing automatic combined score is asserted. Treat local or source evidence as such, not verified production adoption.

- [NextVote: consultation and formal voting](https://github.com/human-centered-computing/nextvote/blob/main/README.md)
- [NextVoice: feedback and beneficiary review](https://github.com/human-centered-computing/nextvoice/blob/main/docs/WORKFLOW.md)
- [NextSupport: current support architecture](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLY.md) and [local pilot evidence](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLINE-SUPPORT-PILOT.md)

## Candidate v1 algorithm

Partition authorized events locally by institution, stable module ID and evaluation year (Europe/Istanbul); retain source and method version. Consented eligible evidence only. Extract exactly three source scores, 0–100, with equal weights:

- **NextVote:** During December, ask people who actually used the module in their institution during the evaluation year: “Was this module useful to you?” One valid Yes/No per eligible person and module. Yes ÷ (Yes + No) × 100. Non-use, abstention and missing answers are not No. Keep eligible/responded counts separate when safe. This is reported usefulness, not proof.
- **NextVoice:** NextVoice accepts feedback, complaints, suggestions and objections and records beneficiary review of the resulting solution. Use the latest valid, unwithdrawn 1–10 usefulness rating for each eligible beneficiary for the chosen module and period. Candidate transformation: average the raw ratings, then apply 100 × (mean − 1)/9. Preserve rating scale and coverage. Debate whether to use one rating per user-module-year or balance multiple independent cases; V1 test uses one per person and module-year.
- **NextSupport:** It helps users with tasks using versioned guides; the current documented pilot does not provide this outcome score. Add a voluntary outcome question after assistance: “Were you able to complete the task you sought help with?” Candidate score: confirmed completion ÷ (confirmed completion + confirmed not completed) × 100. “Not sure”, unanswered and retry events do not enter the denominator; retain separate coverage and uncertainty indicators. Use the latest valid response from each distinct eligible user per module-year in the first trial; discuss whether this misses repeat-task outcomes. Require neither chat text nor legacy ticket closure.

Round each source score to the nearest integer, half upwards. If all three have valid and privacy-safe evidence, average the three integers and round to obtain the institution-module-year score. If a source is missing or suppressed, mark incomplete; never assign zero or silently reweight. Average complete scores of different institutions for the same stable module and year equally, then round. Keep institutions with missing inputs visible in coverage without deducing private results. Do not mix modules, versions improperly, or years. Example: one institution 82, 71, 88 → 80/100; three complete institutions 80, 74, 87 → module 80/100.

For a separate, private design step, module score × a person's independently verified share of that module's work gives that person's module contribution score; sum the valid module scores for the year. Example: 80 × 25% = 20. No linked evidence: no personal attribution. An unrelated repo's effort weights are not a substitute for module attribution. This indicator does not itself verify causal impact, settle an appeal or authorize payment. Compare to objective task outcomes and record harm/safety findings separately rather than averaging them away.

## First-round questions

1. **Coverage and bias:** What happens with a small cohort, users who do not ask for support, repeated feedback, or different participation rates across institutions?
2. **Consistency:** Should an unsure response be excluded or handled differently? How do we choose the time window, source versions, small-cohort policy and one-person deduplication without joining raw records across services?
3. **Evidence and human agency:** What minimal, voluntary follow-up validates task outcomes? How can people correct/withdraw a response and challenge attribution without losing access to service?
4. **Reproducibility:** Provide a synthetic example with missing data, withdrawal or duplicate submissions and specify when the design must be rejected. Test small-group/differencing risks before exposing aggregates.
5. **Decision boundary:** Keep this first three-source formula unchanged as the roadmap baseline; propose refinements within each source. Authorized humans decide on a later revision, pilot, survey announcement and any downstream use.

Do not attach identities, profiles, help conversations, feedback text, private links, or production exports. The common opening is an AI-assisted technical proposal, not an attributed human or model vote. No external model or member response has been recorded.
