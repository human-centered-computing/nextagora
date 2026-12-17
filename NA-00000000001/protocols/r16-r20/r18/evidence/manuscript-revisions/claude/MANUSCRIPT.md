# Human-Centered Transformation in Software Development in the AI Era: Designing the Future from Problem to Solution with ChatGPT, Gemini, Claude, and Codex

*Independent author revision prepared by a drafting assistant (not an author of record). Draft for author review. Not peer reviewed; not submitted or published. Human proposal and module analysis: Murat Delen. Case: NextAgora NA-00000000001, Rounds 1-18. Evidence snapshot: 17 December 2026. Human evaluation and final author feedback are pending. ChatGPT, Gemini, Claude, and Codex are attributed contributors, not authors.*

---

## Abstract

**Background.** Shipping a software milestone is not evidence that the people affected can now do what they needed to do. Teams often report operational indicators, such as a shorter queue, as if they were human outcomes.

**Objective.** To show, in one bounded case, how a human-led, versioned deliberation process can separate indicators from outcomes. The case is the design of NextLife, a modular institutional workspace.

**Method.** We use a retrospective design-science case study. It traces NextAgora discussion rounds 1-18 through a revised analysis of 66 design views and 266 modelled handoffs, a runnable human-proposed baseline (E4), and four separately attributed in-place refinements: ChatGPT, Gemini, Claude, and Codex. Verification consists of a published browser smoke test (E6).

**Results.**
- ChatGPT added route-specific outcome questions to sample previews.
- Gemini kept a connection-feedback live region mounted so that changes can reach assistive technologies.
- Claude extended module search to existing role and summary text.
- Codex placed each module's purpose beside its title in both presentation modes.
- The smoke test passed 24 check instances: four prototypes, two viewport widths (390 and 1440 CSS pixels), and three assertions each.

**Conclusions.** The evidence supports bounded interface behavior on synthetic data. It does not support claims of human benefit, service readiness, accessibility conformance, institutional effect, or superiority of any AI provider. The contribution is a traceable process and a set of testable design propositions linking human needs, module responsibilities, safeguards, and outcome evidence. A human-centered evaluation protocol is proposed but not yet carried out.

**Keywords:** human-centered transformation; design science; generative AI; traceability; software design; outcome evaluation

---

## 1. Introduction

Consider a synthetic student whose registration queue becomes shorter but who still cannot register. An operations dashboard may legitimately record a shorter queue. It cannot legitimately infer improved registration access without checking actual task completion. This gap between indicator and outcome motivated the NextLife workspace. It raises three practical questions. How can a team investigate a human problem? How can it decide whether software is needed at all? What would show that the chosen response worked? The student case is a design fixture, not an observed participant outcome (E1, E4).

We use *human-centered transformation* to mean changing a workflow or institution in response to an evidenced human need while preserving the affected person's access to human help and recourse. It does not mean digitalizing every request. The emphasis on users, tasks, and iteration is consistent with human-centred design as documented in ISO 9241-210 [3]. The European Commission's Industry 5.0 framing provides policy context only, not empirical validation of this case [7].

Generative AI tools are increasingly used to propose or implement software changes. Comparisons among them can easily turn into unsupported rankings. We therefore ask not which tool is better, but what each tool's attributable change enables a human team to inspect, and what remains unknown.

Three research questions structure the case:

- **RQ1.** How do recorded human requirements move from deliberation to a module-level design with explicit acceptance criteria?
- **RQ2.** What distinct improvements emerge when AI contributions are constrained to a common human-proposed baseline?
- **RQ3.** Which claims does the existing evidence support, and which require direct evaluation with people?

**Contributions.**
1. A retrospective, traceable account linking deliberation records to module analysis and prototype changes.
2. A descriptive within-artifact comparison of four attributed refinements, each with an explicit statement of what was not established.
3. A pre-specified evaluation protocol that treats a non-software alternative as a legitimate comparator.

---

## 2. Method and evidence boundary

### 2.1 Design

We follow design-science research, which separates artifact construction from artifact evaluation [1]. We also use the process model that links problem identification, objectives, design, demonstration, evaluation, and communication [2]. These frameworks organize the evidence retrospectively. We do not claim prospective registration, or that all stages are complete. The FEDS framework [4] motivates distinguishing formative artifact evaluation from later evaluation in the setting where the task occurs. The synthetic browser checks reported here are formative. Naturalistic evaluation is separate and pending.

### 2.2 From deliberation to implementation

1. **Identify the need and keep alternatives open.**
   - Round 6 recorded a need-first direction and a non-software path.
   - Round 9 called for holding case content fixed when comparing presentation.
   - Round 14 made evidence, appeal, and authorized human approval explicit invariants across views.
   - Rounds 16-17 recorded attributed alternatives and an integrated candidate, without approving deployment or closing evaluation (E1).
2. **Update the analysis before evaluating the interface.**
   - The Round 18 analysis provides per-view functions, responsibility boundaries, handoffs, acceptance criteria, and verification status (E2).
   - Its 66 views and 266 modelled handoffs are a design inventory. They are not counts of installed services, integration tests, or working API connections.
   - Some views describe different perspectives on the same module.
3. **Freeze and revise one baseline.**
   - The human baseline preserves three separate entries: NextVoice (a need or feedback), NextSupport (an application problem), and NextProject (a project proposal).
   - It keeps the existing layout, catalog, examples, and authorization and appeal boundaries.
   - The clarified human brief replaced an earlier invitation for standalone redesign. Those earlier artifacts are exploratory history and are not observations in this four-refinement comparison (E3, E4).
4. **Keep contributions attributable.**
   - Each contributor's change lives in a separate HTML/CSS/JavaScript copy, with a recorded rationale and commit links for inspection.
   - The outputs do not establish equal effective access to sources. Recorded attempts differed in prompts, attachments, excerpts, retries, and surfaces.
   - Claude and Gemini used focused excerpts for their retained refinement. Neither is treated as having independently reviewed the entire archive.
   - The design is therefore a descriptive, within-artifact comparison, not a controlled model experiment (E5).

### 2.3 Verification protocol

At each of two viewport widths (390 and 1440 CSS pixels), the published check record reports three assertions per candidate:
1. The English design loads all 66 catalog entries without horizontal overflow.
2. The Detailed view opens analysis.
3. One candidate-specific behavior passes.

Four candidates, two widths, and three assertions yield 24 passing check instances. These are not 24 people, independent experiments, or exclusive criteria. A pass says only that the tested condition held in the verification setup (E6).

### 2.4 Data and ethics statement

All demonstrations use synthetic data. No participants were recruited, and no personal data were collected for this manuscript. Any future participant work requires the research and institutional approvals applicable to it (Section 5). None are claimed here.

---

## 3. Results

### 3.1 Process results (RQ1)

The archive records a progression from a stated need, through an explicit non-software option and presentation-invariance requirement, to module-level analysis with acceptance criteria and a runnable baseline (E1-E4). These are documented design decisions, not observed participant outcomes.

### 3.2 Contributions of the four refinements (RQ2)

On the shared baseline, the four refinements address different obstacles: judging whether a problem is resolved, receiving interface feedback, finding a module, and understanding the purpose of a selected module. They should not be collapsed into a single metric or ranked as interchangeable outputs (E5).

**Table 1. Contributions and evidence limits for the retained in-place refinements.**

| Contributor | Change and observed check | Not established |
|---|---|---|
| [ChatGPT](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/chatgpt/improved/) | Clarified the entry purposes and added a separate outcome question to each sample preview. The browser returned three distinct sample results. In the student case, the question is whether registration became possible, not whether the queue shortened. | Whether readers distinguish proxy measures from actual access, or whether any student registered. |
| [Gemini](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/gemini/improved/) | Kept an atomic live region mounted when connection feedback changes. The browser check confirmed a populated result and retained button focus. | Audible announcement, timing, recurrence, or conformance across assistive technologies. The pattern is consistent with the aim of W3C status-message guidance [6]. |
| [Claude](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/claude/improved/) | Search includes existing module roles and summaries rather than only product names and titles. The browser check exercised a purpose query and clearing it to recover all entries. | Human task-findability, search relevance across languages, or error reduction. |
| [Codex](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/codex/improved/) | Displayed the existing module-purpose summary under the title in Simple and Detailed modes and explained that the route is not a required sequence. The browser confirmed the same purpose in both modes. | Whether the added text improves understanding, reduces mistaken handoffs, or increases cognitive load. |

The four prototype URLs, notes, and recorded checks let a reviewer inspect what changed. The refinements are complementary implementation mechanisms. No combined architecture has been selected. This draft does not assert that the public prototypes changed the live NextLife application, or that any proposed cross-module authorization was validated (E5, E6).

### 3.3 Verification results

All 24 check instances passed (E6). As Section 2.3 states, this is a statement about the tested conditions only.

---

## 4. Discussion

**RQ1.** The case documents a path from a stated need to an accountable module and a testable decision boundary. Two design commitments recur across rounds:
- **Reversibility.** A request for help must not automatically become a project commitment.
- **Presentation as preference.** Preserving the case and recourse across presentation modes treats presentation as a preference, not a change in rights.

**RQ2.** The four patches map onto four questions a team can ask:
- Can people find the service?
- Can they tell what it does?
- Will feedback reach them in their interaction mode?
- Do they know what evidence would count as resolution?

Each patch can be reviewed independently before its interactions are tested in combination. Work on human-AI interaction emphasizes, among other concerns, supporting efficient correction [5]. Here, the AI-supplied output is itself subject to human correction and does not authorize changes.

**RQ3.** The record supports code-level changes and synthetic task demonstrations. It does not establish effects on people or the institution.

### 4.1 Limitations

- **Single-case scope.** Generalization beyond NextLife is not supported.
- **Author-led intervention.** The human proposer shaped the baseline, brief, and analysis.
- **Uneven model context.** Contributors had different inputs, excerpts, prompts, and retries (Section 2.2).
- **Evolving prompts.** The record is not a controlled experiment, so no between-model inference is warranted.
- **Narrow test matrix.** Two viewport widths and three assertions per candidate cannot support broad claims. Absence of a failed check does not establish secure tenant isolation, accessibility conformance, or preserved rights across every runtime.
- **Synthetic data.** Actual services have separate authorization and data ownership requirements.
- **Retrospective organization.** The design-science framing was applied after the fact.
- **No human evaluation yet.** Author feedback is pending.

The artifact exists to make claims inspectable and falsifiable, not to substitute for evaluation.

---

## 5. Proposed human-centered evaluation (not yet conducted)

**Preconditions.** Obtain the relevant research and institutional approvals, as applicable, before any participant work.

**Design.** Compare three conditions on the same content and recourse information: a combined candidate, the baseline, and an equivalent non-software checklist. Use counterbalanced order where feasible.

**Outcomes.**
- *Primary, student case:* correct identification of whether registration access improved or remains unverified. Unknown access is treated as unknown.
- *Secondary:* task completion, route-selection errors, ability to find human help or appeal, and workload, each reported separately. Queue time is a secondary measure, not a surrogate for the primary outcome.

**Additional testing.**
- Test actual keyboard and screen-reader behavior against a documented browser/assistive-technology matrix, including repeated results, keyboard focus, and error announcements.
- Test permission revocation, cross-institution denial, evidence revision, and draft preservation only in appropriately authorized test environments, not the public preview.
- Record the human review decision and its reasons separately from participant outcomes. If the checklist achieves comparable outcomes at lower workload, do not assume software is the preferred solution.

**Pending:** Murat Delen's review after the NextLife module updates, combined-variant testing, and participant evaluation. No outcome effect estimate is reported.

---

## 6. Conclusion

The NextAgora case illustrates a versioned way to turn human concerns into explicit module boundaries, candidate improvements, and verifiable interface checks without confusing the delivery of code with a change in human capability. The next decision is not which model wins. It is which changes people can understand and use, while retaining the same rights and an equally usable path to human help.

---

## Evidence and reproducibility

- **E1.** [Frozen Rounds 1-17 discussion archive](https://github.com/human-centered-computing/nextagora/tree/22a98989fe5fcda1a94acda5d6a2d737166e08cf/NA-00000000001/rands). Inspect resolutions for R06, R09, R14, R16 and R17. Resolutions record directions and open questions, not participant outcomes.
- **E2.** [Round 18 all-module analysis](https://github.com/human-centered-computing/nextagora/blob/f0834484a2eb8ba91053c9300ccd052579f24e27/NA-00000000001/protocols/r16-r20/r18/evidence/NEXTLIFE-ALL-MODULES-ANALYSIS.md). Design inventory, per-view criteria and verification limits.
- **E3.** [Human proposal](https://github.com/human-centered-computing/nextagora/blob/2e8ffdf16e793b3ca78011f75465ef6461c96188/NA-00000000001/protocols/r16-r20/r18/evidence/HUMAN-PROPOSAL.md) and [clarified in-place brief](https://github.com/human-centered-computing/nextagora/blob/2e8ffdf16e793b3ca78011f75465ef6461c96188/NA-00000000001/protocols/r16-r20/r18/evidence/REDESIGN-BRIEF.md).
- **E4.** [Runnable human baseline](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/human/r18-workspaces/index.html?v=75aeb3d) and [frozen source](https://github.com/human-centered-computing/nextagora/tree/75aeb3db2605e0308c8634aa4fa53caeb1f4ebfb/discussion/NA-00000000001/18/nextlife-module-analysis/human/r18-workspaces).
- **E5.** [Published comparison and model-specific review notes](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/?v=2942f3b); [publication commit](https://github.com/human-centered-computing/nextagora/commit/2942f3b61e7e34404bc52242122ab35ede678820).
- **E6.** [24-check browser record](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/refinement-browser-checks.txt) (four variants, two viewport widths, three assertions each). The published log is evidence, not a claim of full independent replicability. The reusable verification script should accompany a later research release.

---

## References

1. Hevner, A. R., March, S. T., Park, J., & Ram, S. (2004). Design science in information systems research. *MIS Quarterly, 28*(1), 75-105. [Journal archive](https://aisel.aisnet.org/misq/vol28/iss1/6/).
2. Peffers, K., Tuunanen, T., Rothenberger, M. A., & Chatterjee, S. (2007). A design science research methodology for information systems research. *Journal of Management Information Systems, 24*(3), 45-77. [10.2753/MIS0742-1222240302](https://www.tandfonline.com/doi/abs/10.2753/MIS0742-1222240302).
3. International Organization for Standardization. (2019). *ISO 9241-210:2019: Ergonomics of human-system interaction, Part 210: Human-centred design for interactive systems.* [Standard record](https://www.iso.org/standard/77520.html).
4. Venable, J., Pries-Heje, J., & Baskerville, R. (2016). FEDS: A framework for evaluation in design science research. *European Journal of Information Systems, 25*, 77-89. [10.1057/ejis.2014.36](https://link.springer.com/article/10.1057/ejis.2014.36).
5. Amershi, S., et al. (2019). Guidelines for human-AI interaction. *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*, Paper 3. [10.1145/3290605.3300233](https://doi.org/10.1145/3290605.3300233).
6. World Wide Web Consortium. Understanding Success Criterion 4.1.3: Status Messages. [W3C guidance](https://www.w3.org/WAI/WCAG21/Understanding/status-messages).
7. European Commission, Directorate-General for Research and Innovation. (2021). *Industry 5.0: Towards a sustainable, human-centric and resilient European industry.* [10.2777/308407](https://op.europa.eu/en/publication-detail/-/publication/468a892a-5097-11eb-b59f-01aa75ed71a1).

---

## Teaching appendix · Draft for NextTeach

**Learning goal:** Given a plausible operational improvement, distinguish an indicator from a human outcome and name one appropriate verification step.

### 1. Connect to a familiar problem
The queue got shorter. Did the student register? Which part of the statement is evidence, and which remains unknown?

### 2. Explore one design decision
Open the [ChatGPT refinement](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/chatgpt/improved/r18-workspaces/index.html), run the synthetic NextVoice example, then compare the outcome prompt with the [human baseline](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/human/r18-workspaces/index.html). Identify how the same information could also fit on a paper checklist. Compare the intended benefit with the browser check in [E6](#evidence-and-reproducibility).

### 3. Check your understanding
A learner says, "The browser checks passed, so the redesign made registration fairer." What conclusion does the evidence actually permit?

**Explanation.** The checks show that specified interface behaviors worked with synthetic data. A fairness claim would need a defensible group-specific definition, a comparison, and evidence about actual registration access and errors. The correct current conclusion is that the artifact makes that question inspectable.

---

## Externally unverified content (flags for the author)

- **Locked evidence URLs (E1-E6) and the teaching-appendix links** were preserved verbatim. I did not open them in this session, so every statement about their contents (round resolutions, the 66/266 counts, the 24 passing checks, the commits, and the refinement behaviors) rests on your manuscript and is unverified by me.
- **References 1-7** were retained as given. I did not re-check bibliographic details, DOIs, or links in this session. Please verify them before any submission, especially the Industry 5.0 DOI, the ISO record, and the W3C page, which can move.
- **Round-by-round claims** (R06, R09, R14, R16, R17) and the statement that earlier standalone redesigns were exploratory history come only from your text.
- **No external data, citations, results, or outcomes** were added. All human-benefit, accessibility, fairness, and service-readiness outcomes remain unestablished.

## Changelog

- **Title:** kept exactly as given.
- **Abstract:** restructured into background, objective, method, results, and conclusions. All numerical facts were kept and the limits made explicit.
- **Introduction:** added the AI-comparison motivation and a contributions list. Definitions and RQ1-RQ3 were kept.
- **Method:**
  - Added design framing and FEDS [4] to the design-science rationale, using the existing reference list.
  - Added a data and ethics statement (synthetic data, no participants).
  - Kept the verification arithmetic (4 x 2 x 3 = 24).
- **Results:** separated process results, Table 1, and verification results. Table content was kept, with the cell-level limits preserved.
- **Discussion:** renumbered as Section 4 and added an explicit limitations list that includes retrospective framing and uneven model context.
- **Evaluation protocol:** made primary and secondary outcomes explicit and kept the non-software checklist as a legitimate comparator. All approval and pending-feedback statements were kept.
- **Conclusion, evidence list, and teaching appendix:** preserved, including the learning goal and the reveal-explanation item.
- **Not added:** participants, datasets, rankings, results, approvals, or any submission or publication claim.
