# NextAgora research workspace: redesign pilot

**Status:** documentation prototype, not a deployed screen or working integration.  
**Pilot question:** Can we trace a change prompted by student feedback and distinguish the intervention from its effect on students?

[Discussion](#discussion) · [Research and sources](#research-and-sources) · [Synthesis](#synthesis) · [NextArticle handoff](#nextarticle-handoff) · [Roadmap decision](#roadmap-decision)

## Proposed topic layout

One topic, one research question, five sections. The header shows the research question, the discussion status and the evidence status separately. In the discussion, a participant can link a source card instead of pasting the same text into multiple threads. A synthesis shows supported, disputed and insufficiently evidenced claims. For now, store the rights-cleared research material in `NextArticle/`; transfer is manual, and the Next Article application is unchanged. The review is not an implementation decision.

In NextDesign: on narrow screens the sections remain selectable with keyboard focus; status is expressed in text, not color alone. English is the canonical fallback; label keys must also support Turkish, German and Arabic. Do not replace the existing discussion path or migrate old records in the first pilot.

## Discussion

**Fictional prompt (TR):** “Danışmanlık süresi ayrıldı ama zamanında görüşme yapabildik mi?”  
**Interpretation to test:** More time allocated may help. It does not demonstrate that students obtained appointments, were seen faster or resolved their questions.  
**Counterpoint to retain:** An increase in allotted time can coexist with longer waiting times if demand rises or slots are concentrated at inconvenient hours.  
**Next question:** What evidence would distinguish those explanations?

## Research and sources

| Card | Source and type | Finding or use | Limit and review |
| --- | --- | --- | --- |
| SRC-01 | [Harran University, Department of Public Finance, student feedback](https://www.harran.edu.tr/akademik/lisans-programlarimiz/maliye/bolumler/ogrenci-geri-bildirimleri), institutional web report; accessed 2026-12-06; cites June 2026 self-assessment item 1.4 | After a survey flagged insufficient advising time, the department reports redistributing workload and raising the first-year minimum allocation per student per semester from 17 to 60 minutes. | Reported change in service provision, not actual time received or a measured improvement. The public page does not show use of NextLife. Author verification pending. |
| SRC-02 | [Participatory governance manuscript, v0.3](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextAgora/article/participatory-governance-to-institutional-transformation/manuscript.md), project research draft | Connects this example to RQ1 (traceability) and RQ4 (human outcomes). | Conceptual background only; not corroboration or empirical evidence. Link is navigational; pin a revision before export. |

**Reusable source card:** source ID, type (paper/project/report/dataset), title and author, URL or DOI, revision and access date, what it found, relevance, limitation, claims it supports or challenges, access scope, and human review status. A missing citation or revision stays visible; it is not silently filled in. Private evidence stays in its authorized system; no student records belong in this repository.

## Synthesis

- **Source-reported:** The institution increased the first-year minimum advising time. Link: SRC-01.
- **Not established:** How quickly a student could actually receive advice, or whether more students resolved their question at the first meeting.
- **Proposed NextResult measures:** median days from request to completed advising, resolution at first completed meeting, and the share of eligible requesters not offered a slot in a defined interval. Compare similar semester periods; disclose counts, incomplete cases, and other changes. No outcome values are invented.

## NextArticle handoff

Example export payload, conceptual only: topic URL and reviewed revision, question, selected claim IDs, source IDs and durable references, open objections and limitations. A future author workflow could preview access-filtered content, confirm selections, then attach a snapshot to an existing manuscript draft. Revoked or unauthorized source metadata is excluded; review again before sharing or publishing. Never export participant names, private remarks or unreviewed claims by default. The handoff does not publish the manuscript.

**Candidate text (pending author review):** A departmental example illustrates why service provision and student outcomes should be measured separately. The department reports increasing minimum advising time after student feedback. This record supports a claim about provision, not a claim that students gained easier access or resolved issues faster.

## Roadmap decision

No implementation decision in this case. If a human decision is made, link both ways to [Agora analysis inputs](../NextRoadmap/README.md) and the [canonical NextRoadmap analysis](https://github.com/human-centered-computing/nextroadmap/tree/main/NextAgora) and capture the options considered, rationale, decision owner, cited evidence and unresolved questions. NextAgora owns deliberation and source review; NextArticle owns the manuscript; NextRoadmap owns implementation decisions and plans.

## Acceptance for a future UI pilot

1. Open one topic and reach the five sections; one source card can be cited from two opposing discussion entries.
2. A reviewer can find the source behind a claim and distinguish a reported action from an unmeasured outcome.
3. Export preview omits an unauthorized or unreviewed card and retains caveats for approved claims. Author can see and verify the pinned references.
4. A research conclusion does not automatically approve a Roadmap plan or publish an article.
