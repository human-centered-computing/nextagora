# Research Design — Participatory Governance, Three Institutional Impacts and Human-Centered Results

> **Working protocol v0.3 — conceptual proposal only.** This document contains no actual study outcomes, pilot, verified empirical data or claims of implemented integrations. Planned collaborators: Murat and İbrahim; methodological and authorship decisions remain subject to joint agreement.

[Article README](README.md) · [Working manuscript](manuscript.md) · [NextResult publication rules](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextResult/PUBLICATION_POLICY.md)

## 1. Central proposition and contribution

**Proposed contribution:** a *privacy-aware feedback-to-outcome accountability model* that connects (a) individuals' feedback, (b) consultation and decisions by authorized people or groups, (c) three separately assessed types of institutional impact, and (d) independently reviewable human-centered outcomes, with a strictly controlled route to **public, anonymized or safely aggregated reporting**.

The primary unit of analysis should be a **problem/intervention/outcome case**, not the number of submitted feedback messages or votes. Multiple submissions may inform one task/project; one submission may lead to several tasks; a vote may inform a decision but does not automatically authorize an administrative action.

## 2. Actors and modules

| Actor/module | Proposed function | Boundary |
| --- | --- | --- |
| **NextVoice (planned)** | Receive individual problems and proposals **and separate personal human-centered impact measurements** (baseline/follow-up, accessibility, burden, experiences, harm); notify people of progress | Individual feedback and measurement are different record types; identity and sensitive evidence remain restricted |
| **NextVote** | **(a) Collect structured information from defined groups** (surveys, needs assessments, before/after measures), **(b) collect votes or decisions** from lawfully eligible individuals or groups | Group survey mode and voting mode have distinct purposes; define selection, legal authority, secrecy, quorum and binding status as applicable |
| **Feedback three-impact assessment** | For each feedback evaluate: **(1) reasoned response**, **(2) NextTask action if justified**, **(3) NextProject structural change if justified and approved** | Every dimension evaluated; tasks and projects are **not automatic**; document justification for inaction |
| **NextTask / NextProject** | Implement operational remedies and planned structural improvements, respectively | Completion is an operational output, not validated human benefit |
| **NextResult (planned)** | Triangulate authorized NextVoice individual measurements, NextVote group information and relevant lawful decision data, and independent Task/Project evidence; evaluate domains of human outcomes and possible harms through human–AI review | Confidential case files and public reports separated; AI cannot self-approve conclusions, algorithm updates or public release; no automatic publication |

**Human–AI accountability:** people and institutional decision-makers define human outcome criteria, question instruments and decision rights; AI may assist translation, coding, comparison, anomaly detection and evidence summaries. Independent humans validate conclusions and algorithm changes, affected people can challenge assessments, and responsible authorities approve corrective actions and releases.

## 3. End-to-end traceability and privacy separation

```text
Private, access-controlled:
  NextVoice submission(s) ──┬── response and information
                             ├── NextTask assessment → action(s) if warranted
  NextVote consultation ─────┤
  / authorized decision      └── NextProject assessment → project if warranted
                                      ↓
                           NextResult protected case evaluation
                           baseline → observed change → harms/rights review
                           affected people's feedback → human decision
                                      ↓
                              Publication safety gate
                           necessity/authority + anonymization risk
                           aggregation/suppression + human approval
                                      ↓
Public: released report with independent public ID,
       method, date, caveats and only safe group-level information

Protected links reconnect findings to original participants and
institutions; direct person/submission/ballot identifiers stay private.
```

Do not expose raw voting records, individual-level feedback IDs, or persistent identifiers that enable public cross-dataset joins. Confidential traceability is different from publicly traceable identities.

## 4. Research questions and possible hypotheses

- **RQ1 (governance):** How can feedback and authorized group decision-making connect to three distinct accountable institutional responses without confusing consultation with formal decision authority?
- **RQ2 (human outcomes):** Which outcome and harm indicators validly capture benefits, distributional fairness and recurrence beyond task/project completion?
- **RQ3 (legal safeguards):** How can participation, voting rights, confidentiality, privacy, procedural fairness and contestability be protected across system boundaries?
- **RQ4 (publication):** Under what conditions can results be released as public, anonymized/aggregated information without substantial re-identification risks?
- **RQ5 (verification and learning):** How can an evidence-linked human–AI evaluation algorithm be iteratively refined, compared and validated while preserving independent human authority, version history, error reporting and correction?

**Provisional hypotheses to test, not established findings:** transparency and follow-up may improve perceived procedural fairness; before/after human-outcome review may reveal failures missed by completion metrics; privacy gates may reduce disclosure risk while limiting granularity.

## 5. Evaluation model and measurement plan

| Three-impact dimension | Operational output | Human-centered outcome question | Candidate evidence |
| --- | --- | --- | --- |
| 1. Response | Timely, reasoned explanation given | Did the person understand, gain access to a remedy or exercise review rights? | Accessible voluntary participant follow-up; response adequacy review |
| 2. Task | Action undertaken/completed | Was the immediate problem reduced without new burden? | Pre/post service logs, recurrence, field verification, affected people's accounts |
| 3. Project | Structural project approved/completed | Did durable access, fairness, safety, autonomy or service quality improve? | Baseline and follow-up intervals, qualified comparison, subgroup and harm review |
| NextVote participation (cross-cutting) | Consultation or authorized decision completed | Were the right people able to participate under fair, understandable procedures; was the decision respected lawfully? | Eligibility-process audit, participation coverage, procedural objections, aggregate voting results where legally releasable |

**Always distinguish** process output, short-term outcome, long-term impact, and unintended harm. Define indicators **before** intervention where possible, with participation by affected people. Avoid constructing a single "human-centered score" that hides rights violations. An observed before/after difference is not automatically attributable to the intervention.

### Research methods proposed

1. Systematic/scoping review with documented inclusion criteria and real verifiable references (not yet performed).
2. Participatory requirements analysis: people affected, institutional staff and independent legal/rights reviewers; document disagreement.
3. Design-science specification: process/role model, states, linkages, permissions and privacy release gate.
4. Expert review or legally approved case pilot with ethics assessment, accessibility testing and security/privacy threat modeling.
5. If feasible, comparison group or interrupted-time-series design; otherwise explicitly limit causal claims. Combine administrative data, voluntary qualitative accounts and harm/rights checks.
6. Analysis and publication of only duly authorized, privacy-reviewed, appropriately aggregated findings; record limitations, null effects, unequal effects and adverse events.

### Individual evidence, collective evidence and continuous human–AI validation

**Do not reduce NextVoice to a complaint inbox.** Its measurement inputs should include individual **before/after** experiences, service burden, perceived rights and accessibility, adverse effects and longer-term recurrence — collected separately from issue reporting under a lawful purpose. **Do not reduce NextVote to ballots.** Group information gathering can measure a defined cohort's needs and outcomes, independently of its authorized decision/voting mode.

When combining legally compatible evidence, distinguish the target population from actual respondents, nonresponse and selection effects; secret votes must never be combined with identifiable NextVoice personal experiences. Institutionally verified Task/Project delivery data provide an intervention timeline, not an automatic causal explanation for measured change.

**Algorithm governance as a research hypothesis:** define outcome domains with affected people; test transparent AI-assisted coding/estimation on held-out material; compare errors and distributions across groups; have independent human specialists validate interpretations and rights/harm concerns; record model, instrument and evidence versions, corrections, approvals and rollback. An update must not deploy or publish itself automatically. Re-assess prior claims when changes materially affect interpretation. [NextResult algorithm protocol](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextResult/EVALUATION_ALGORITHM.md) provides the proposed detailed stages.

**Evidence requirements:** pre-specified baseline and follow-up, justified comparison strategy where possible, provenance, qualified uncertainty, rights and harm checks, and explicit limits on causal attribution. If evidence is insufficient, report **insufficient evidence**, not a fabricated impact number. A human-centered outcome should be expressed through multiple relevant dimensions rather than one opaque universal score.

## 6. Proposed records and separation of concerns

**Restricted domain (not open data):** `feedback_id`, authorized `vote_event_id` (not individual secret ballots), `impact_assessment_id`, `task_id`, `project_id`, `protected_result_id`, institution/decision authority, protected participant data, lawful basis, permissions, before/after measures, evidence provenance, confidence and appeal/review history.

**Public release domain:** `public_release_id` unrelated to protected IDs; safe high-level subject and time window; scope and group size **only if non-identifying**; aggregate indicator definitions; baseline/follow-up comparisons with uncertainty; rights and harm findings in safe form; methodology/limitations; reviewer/publication approval; version, corrections and withdrawal notes.

Use a restricted mapping service to associate releases with the internal cases; **never publish that mapping or raw identifiers**. Do not claim pseudonymization is anonymization.

## 7. Privacy-by-design publication decision

See [NextResult publication policy](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextResult/PUBLICATION_POLICY.md). Required checkpoints before **any** public result:

1. Establish lawful authority, purpose, minimization, retention and whether public dissemination is necessary; consent alone is not always an adequate legal basis or confidentiality safeguard.
2. Identify singling-out, linkage and inference risks, especially in small populations, rare incidents, precise locations/times and repeated report versions.
3. Aggregate/suppress risky cells, generalize quasi-identifiers and remove verbatim sensitive narratives; assess differencing attacks across releases. No fixed group-size threshold is universally safe.
4. Independently review rights implications, data quality and whether the proposed public report remains re-identifiable.
5. Obtain accountable human publication sign-off, document the risk decision and a correction/takedown process. If sufficiently safe disclosure is impossible, **do not publish the case-level result**; publish only a broader aggregate or no report.

A public website cannot guarantee recall of downloaded copies. Avoid claims of "fully anonymous" publication unless risk has actually been addressed.

## 8. Case illustrations (hypothetical, not evidence)

**Recurring building flooding:** People report repeated harm through NextVoice; a responsible body explains status, commissions immediate drain maintenance through NextTask, and evaluates longer-term infrastructure through NextProject; an authorized group may be consulted through NextVote on lawful options. NextResult examines subsequent recurrence, affected people's safety and burden, unequal effects and unanticipated harms. Public reporting should use safely generalized results; individual addresses, complaints and vote choices remain protected.

**Information-only request:** NextVoice provides a reasoned explanation; both task and project tracks are assessed as unnecessary with justifications. NextResult may apply a proportionate light-touch check of understanding and accessibility rather than generating spurious projects.

## 9. Research ethics, limitations and completion criteria

Before any empirical pilot: define institution and jurisdiction, lawful permissions, ethics review where required, participant protections, methodology, comparator, anonymization assessment, ownership of decisions and a publication venue. Account for response bias, uneven accessibility, selection effects and lack of causal identification.

**Exit criterion for a scholarly manuscript:** verifiable prior work, reproducible design and methods, an explicit legal jurisdiction, clear claims/limits, ethically authorized evidence if any, independent scrutiny and joint author approval. Current status remains **conceptual design only**.
