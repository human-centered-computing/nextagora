# NextLanguage: independent, multilingual translation for NextLife

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Discussion](../README.md)

**2026-12-22 | Research report v0.1 | Candidate, not a model selection.** Human-directed, AI-assisted preparation. Independent review and measured translation results pending.

## Goal and architecture

Make participation and the three-center HumanAI accessible across languages without forcing each center's model to be equally multilingual. NextLanguage is a separate, replaceable, local translation component usable by any NextLife module. Request: `{"source_language":"tr","target_language":"en","text":"…"}`; response: `{"translation":"…"}`. No application database, retained payloads, raw logs, external inference or training on user content. No silent truncation. The calling module retains its own authorized records; identity, permission and ethics rules remain externally enforced, regardless of translated content. A translator is not a decision-maker. Keep named entities, numbers, negation, dates, attribution and authority intact; reject unsupported or incomplete requests. Translation must not silently turn an unapproved action into an approved one.

## Candidate screening

| Candidate | Primary evidence | Assessment |
|---|---|---|
| MADLAD-400 3B | [Official card](https://huggingface.co/google/madlad400-3b-mt), [paper](https://arxiv.org/abs/2309.04662) | Apache-2.0; multilingual encoder-decoder, CPU/GPU local inference. Dataset card 419 languages; coverage not proof of equal quality. Start with full precision, not an automatic winner. |
| MADLAD 7B / 10B | [7B](https://huggingface.co/google/madlad400-7b-mt), [10B](https://huggingface.co/google/madlad400-10b-mt) | Apache-2.0; larger candidates to compare if meaning preservation or throughput differs. Need measurements on same data and hardware. |
| MADLAD 3B INT8 | [Nextcloud-AI conversion](https://huggingface.co/Nextcloud-AI/madlad400-3b-mt-ct2-int8) | Resource-efficiency comparison only, not default; verify conversion provenance and semantic non-inferiority. |
| OPUS-MT | [Developer source](https://github.com/Helsinki-NLP/Opus-MT), [testsets](https://github.com/Helsinki-NLP/OPUS-MT-testsets) | Language-pair baseline, CC-BY 4.0 models available; exact direction, license, coverage and quality must be checked. |
| NLLB-200 | [Official model card](https://huggingface.co/facebook/nllb-200-3.3B) | Research comparison only: CC-BY-NC-4.0 does not meet unrestricted deployment requirement. |

The original MADLAD paper describes 419-language data and a larger MT model trained on over 450 languages; these are authors' reported findings, not our 3B results. Verify each direction, model card and dataset license; no claim of entirely reproducible training pipeline or best global translation.

## Experiment NL-E01: feasibility and meaning preservation

- Mac Docker CPU-only pilot, 128 GiB host RAM; container cap 6 CPUs / 32 GiB RAM. FP32 3B original checkpoint, ~11.8 GB weights, revision `fa184c675da0b5c9e1c8694fccd4e12e2d422094`; expected SHA256 `66ff5f8fcaf92291da486fdfbd4d5233cec90e1359348a56e3172c978b3a76d4`. PyTorch 2.8.0, Transformers 4.57.3; batch one, beam four. Verify hash and record actual environment before inference.
- API contract: seven synthetic tests with a fake translator passed; ten token codes located (tr, en, ku, ar, de, es, ja, zh, fr, ru). Token existence does not certify correct direction or Kurmanji quality.
- Initial ten synthetic smoke cases: TR→EN, EN→TR, TR→KU, KU→EN, AR→EN, DE→TR, TR→AR; preserve quantities, negatives, permissions, versions and terminology. No personal data, no human-subject research. Marker pass indicates presence, not fidelity.
- Held-out experiment after protocol review: balanced per-direction test sets, reference translations independently reviewed by competent bilingual people; publicly usable benchmark (e.g. FLORES where licensed and directions available) plus separate synthetic domain cases. Same inputs and decoding budget across comparable models. Report per-language coverage, exact critical-fact preservation, additions/omissions, wrong language, chrF and COMET if validated for the languages, bilingual adequacy and fluency, failure rates, cold/warm latency median/p95, peak RAM and throughput. Pair comparisons; report uncertainty and missing references, not only average.
- Downstream ablation: T0 original language without translation; T1 source→English→same three centers→source language; T2 human-verified English reference on same tasks. Hold center models, policy version, evidence and tools constant; score decision quality, citation/claim support, authorization errors, fairness and compute. Separate translation and reasoning errors. Do not let model or translation grant authorization.

## Results as of 22 December 2026

| Measure | Observed |
|---|---|
| Docker candidate image built | Yes |
| Mock API/validation tests | 7/7 |
| Tokenizer target codes found | 10/10 checked |
| Full precision download/checksum | In progress; checksum not yet verified |
| Actual translations / semantic quality / latency / memory | Not measured yet |
| Model superiority / final selection | Not established |

Do not convert expected results into observed figures. Add date, checkpoint, test inputs/outputs (synthetic only), hardware, failures and human review after each run. A successful smoke test does not establish research-grade quality. Prefer fidelity over resource savings; critical meaning changes block acceptance, including errors in negation, authority and personal-data restrictions.

## Article handoff

First discuss NL-E01 in NextAgora, amend protocol, lock versions and run comparisons; archive evidence, negative results and dissent. Then prepare a separate NextArticle manuscript for this experiment series, cross-reference NH-001 multilingual ablation without duplicating claims. Clearly distinguish pilot evidence, peer review and publication. No automatic scientific acceptance.
