# Next Agora · Localization standard

[English](LANGUAGE-STANDARD.md) · [Türkçe](LANGUAGE-STANDARD.tr.md) · [Deutsch](LANGUAGE-STANDARD.de.md) · [العربية](LANGUAGE-STANDARD.ar.md) · [Kurmancî](LANGUAGE-STANDARD.ku.md) · [Español](LANGUAGE-STANDARD.es.md) · [简体中文](LANGUAGE-STANDARD.zh-CN.md) · [日本語](LANGUAGE-STANDARD.ja.md)

English is the canonical, default and fallback language. Start every new document in English, Turkish and German. Preserve the other supported editions and complete them in later translation passes. When a translated target exists, links should stay in the reader’s language.

| Language | Role |
| --- | --- |
| English | Canonical source, default and fallback |
| Turkish | Required for first publication |
| German | Required for first publication |
| Arabic, Kurmanji, Spanish, Simplified Chinese, Japanese | Preserved; complete in subsequent translation passes |

Keep stable English topic slugs and file base names; use language suffixes beside the canonical file, not separate topic folders. When the English source changes, keep existing translations, update them or mark them as stale. If a same-language target does not exist yet, clearly label any English fallback. These are documentation and publishing defaults; existing application-language settings are not changed.

[NextLife](https://github.com/human-centered-computing/nextlife/blob/main/docs/LOCALIZATION.md)

Contributors may submit ideas in any supported language. Keep the original contribution and link translated summaries to the same topic. Before merging a new topic, check all three initial versions, their navigation, and topic status. Preserve established paths and support right-to-left reading for Arabic without changing repository paths.

## Citation identity and translation revisions

For a research packet entering citation review, place `citation-parity.json` beside the exact `README.md` and local editions in its NextHome record. English, Turkish and German are the first-publication minimum; list all additional required editions in `requiredLocales`. CI checks every registered edition, including additional languages. Do not mark unregistered legacy records as validated or use a fallback as proof that a required translation passed.

A schema v1 manifest has `schemaVersion: 1`, `requiredLocales`, and `editions` keyed by locale. Each edition records `documentSha256` (the exact file bytes), `sources` (stable `id`, exact `doi` or null, HTTPS `url`), `claims` (stable `id`, `sourceIds`), and `humanRelevance`. Authorized humans review each edition's actual claims and citations, including negative findings, caveats and whether a source supports the language-specific wording. Record `status: verified`, `locale`, `editionSha256`, `canonicalSha256`, `metadataSha256` and a safe opaque `decisionRef` only once their exact-revision decision is verified through the appropriate controlled process. Use `citationMetadataDigest(packet)` for the metadata digest. Do not include private records or identities in the public manifest.

Run `node scripts/check-citation-parity.mjs --scan` in the repository, or require the exact candidate manifest directly with `node scripts/check-citation-parity.mjs citation-parity.json en=README.md tr=README.tr.md de=README.de.md` and arguments for every other edition. Missing or stale files, source mismatches, altered claim associations and absent or stale human receipt metadata all fail. The automated check validates identity parity and receipt metadata, not link availability, semantic relevance, the authenticity of a decision or the reviewer's authority. Verify the decision independently; CI success is not approval to publish, collect data or invite human reviewers. A changed English edition, translation or citation mapping requires a new exact-revision check. Historical rounds without a manifest are not checked by the scan and receive no new status.
