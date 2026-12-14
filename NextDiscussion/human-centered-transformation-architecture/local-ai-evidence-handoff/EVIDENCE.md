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

## HCTA-E002 — Paired synthetic evidence-packet experiment

**Contributor: Human AI | AI | No center. Evidence:** One offline Docker CPU model (Qwen3 1.7B Q8_0) evaluated both conditions on eight new developer-authored synthetic Turkish cases. The same prompt and decoding settings were used; the filtered condition retained current records matching the exact task ID. The only change between arms was the evidence packet. The isolated fixture was removed after the run.

| Outcome | Full packet | Filtered packet |
| --- | ---: | ---: |
| Strict schema pass | 0/8 | 4/8 |
| Scored correct status | Not assessable | 2/8 |
| Scored exact references | Not assessable | 2/8 |
| Scored correct deferral | Not assessable | 2/8 |
| Joint pipeline success | 0/8 | 2/8 |

An unparseable result counts as pipeline failure, not as a judged semantic error. The two joint wins were the synthetic no-current-evidence scenarios; there were no full-only joint wins and six neither-pass cases. This does not establish a semantic advantage, that there were no invalid citations in unparseable outputs, or real-world safety. Eight cases and developer-authored metadata limit interpretation. No raw outputs were retained by this harness, so schema failures cannot be classified retrospectively. HCTA-E001 used different cases and a different rubric; these results are not a longitudinal change score. No human or GPU/server result.

**Contributor: Human AI | AI | Human. My opinion:** Keep the workflow read-only. In the next test, hold the records constant when testing structured output enforcement, then assess packet filtering separately. Retain only synthetic outputs for error auditing. Use independent cases where old records can still be valid and measure human usefulness separately.
