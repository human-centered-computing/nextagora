# NextLawyer — proposed synthetic pilot and human-impact protocol
**Status:** Draft research design; no participants, client files, system integrations or evaluation results exist.

## Research design
- Compare a lawyer-only baseline with lawyer-supervised AI assistance on **fictional** matters (e.g., invented consumer, labor, family, tenancy and administrative-law scenarios). Jurisdiction-specific examples require a qualified local lawyer to review the fictional facts and relevant sources.
- Pre-register source sets and applicable dates, task instructions, quality rubric, review gates, test environment, stop rules, accessibility needs and reviewer independence.
- Use fabricated names and evidence only. Never export live case documents, attorney–client communications, IDs or UYAP material into public Agora, prompts, source-control history or evaluation artifacts.
- Obtain legal, ethics, privacy and security approvals before expanding to any real-person research; use separate authorization for each prohibited-by-default integration.

## Measurements
| Dimension | Proposed measurement | Safety threshold / caveat |
| --- | --- | --- |
| Legal source accuracy | Existence, jurisdiction, applicability and effective date of each cited authority independently checked | Any invented or non-verifiable authority blocks finalization |
| Factual fidelity | Reviewer counts claims unsupported or contradicted by case evidence | No unsupported claim can pass the lawyer approval gate |
| Deadlines | Independent qualified lawyer validates every deadline calculation and trigger | Any uncertainty stops automated reminders from being represented as final |
| Confidentiality | Access-control, tenant isolation, exfiltration and log-sensitivity tests | Zero known unauthorized disclosures in the controlled pilot; stop on incident |
| Client comprehension | Standardized questions before/after a plain-language explanation | Compare groups and accessibility barriers; no benefit presumed |
| Work burden | Total lawyer time incl. verification/rework and financial/compute cost | Compare full costs, not generation time alone |
| Human agency/harm | Choice comprehension, corrections, distress, exclusion and perceived fairness | Report adverse outcomes and differences; never infer from case volume |

The lead lawyer must set numeric improvement targets and acceptable test tolerances **before** tests; no unsupported performance percentages are asserted. A second qualified reviewer assesses source accuracy and omissions without relying solely on the original drafting lawyer.

## Go / no-go
Advance only if the legal profession/privacy/security review is documented; synthetic confidentiality and accuracy gates pass; time/cost are compared fairly; adverse outcomes and accessibility are analyzed; and a specifically authorized human decision exists. Otherwise revise or stop. The implementation remains separate from the research discussion.
