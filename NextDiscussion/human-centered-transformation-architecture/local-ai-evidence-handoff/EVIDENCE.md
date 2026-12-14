# Human-Centered Transformation Architect AI: A NextLife Pilot Study on Evidence-Based Task Handoff

*İnsan Merkezli Dönüşüm Mimarı Yapay Zekâsı: Kanıta Dayalı İş Devri Üzerine Bir NextLife Pilot Çalışması*

Article key: `local-ai-evidence-handoff`. This is the public companion to the restricted article evidence register. No private URL or raw records are included.

| ID | Record | What it can establish |
| --- | --- | --- |
| HCTA-E001 | [Pinned synthetic results](https://github.com/human-centered-computing/nextarticle/blob/f747c10f84a9812417bc696177a1b6529e56367e/docs/hcta-local-handoff/evidence.json) | The same small offline Docker CPU model ran on 12 synthetic Turkish cases. Fresh retest: 12/12 readable, 5/12 correct status, 5/12 exact sources, and 2/12 both. Baseline: 0/12 readable. |
| HCTA-R001 | [Internal AI critique](https://github.com/human-centered-computing/nextarticle/blob/f747c10f84a9812417bc696177a1b6529e56367e/docs/hcta-local-handoff/review.md) | Explains result labeling and remaining gaps; neither independent human review nor replication. |

## Evidence gaps

Native Mac GPU, institution-hosted GPU, independent held-out results, explanation quality, abstention performance and human benefit remain unmeasured here. Do not infer model readiness from successful parsing.

## Recheck evidence

Recheck evidence when a source, experiment, scoring rule, or draft claim changes, and before each editorial decision. Record what changed, the checked date, and the exact revision. Do not silently replace a cited result; retain the prior version. Treat planned or unavailable evidence as unverified.

## Research references

- [Gao et al. (2023), Enabling Large Language Models to Generate Text with Citations](https://aclanthology.org/2023.emnlp-main.398/) — supports assessing whether citations actually support the generated claims.
- [Kamath, Jia, and Liang (2020), Selective Question Answering under Domain Shift](https://aclanthology.org/2020.acl-main.503/) — motivates measuring abstention when available evidence is insufficient; it is not a NextLife benchmark.
- [Amershi et al. (2019), Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) — motivates making limits visible and helping people correct AI outputs.
