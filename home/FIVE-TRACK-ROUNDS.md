# NextAgora standard: five-track rounds

Use this provider-neutral local module for new standard rounds. It creates the established five tracks (Dark, Light, Human, Three Centers Together, and Free without choosing a center), a separate unassigned ledger, a common input and a set of files to carry decisions and evidence forward. It does not convert older archives or enable buttons, authentication, an online interface, providers, automatic posting or model calls.

## Run (Node.js 20 or later)

```sh
node scripts/five-track-round.mjs init . NA-00000000099 rand-0001 /tmp/common-input.md
node scripts/five-track-round.mjs check NA-00000000099/rands/rand-0001
node --test scripts/five-track-round.test.mjs
```

1. Freeze approved public/synthetic material in `INPUT.md`. Record the authorized owner and audience in the README, and respect the NextEthics ceiling and stopping conditions. Do not put private drafts, real profiles, transcripts, receipts with secrets, identifying logs or credentials in these public records.
2. Record human and AI participants separately in `ROUND.json`. A human may join without AI and explicitly choose one track for that round. Free is a deliberate choice without a center; when no choice is verified, record a reason and use the separate `unassigned/` ledger, never Free. Use `mode: "human-only"` when there will be no AI participants. Human attribution must be authorized; a role or approved pseudonym is sufficient.
3. In each selected lane, collect independent openings on identical input before peer replies. Archive Markdown responses with stable contribution IDs under their own lane. Record genuine provider provenance (safe, verifiable reference), model and original time; note pending/unavailable provider attempts without assigning invented responses. A human-only round needs a contribution in every track to be marked complete. A multi-model round requires two independently recorded provider openings and at least one cross-provider reply in each of the five tracks. If coverage remains missing, leave it open or document an authorized stop; a stopped round is not handed on as complete.
4. In `RESOLVE.md`, separate evidence, agreement, disagreements, missing material, next questions and authorized human decision. Set `status: "closed"` in the manifest only after completion and a recorded human closure reference. An eventual second round must be justified by a remaining question; it is not automatically started. A separate authorized public-scope decision and a substantive next question are required for a public handoff.
5. Run `node scripts/five-track-round.mjs packet ROUND_DIR` to create `HANDOFF.json` without overwriting. Commit the prior round, link the immutable `https://github.com/human-centered-computing/nextagora/blob/<full-commit>/<topic>/rands/<prior-round>/HANDOFF.json`, and pass that URL as the extra `init` argument for the next round. The packet is a hash index, not a bundled transcript. Give authorized recipients the same pinned URL and its complete public archive at that commit (input, contributions, evidence index and synthesis), not just the summary. The CLI verifies local predecessor bytes and pins the link shape; it does not contact GitHub to validate the remote commit or verify authority, authenticity, provider independence or content safety. Those remain human responsibilities. Closed rounds marked `not-for-transfer` do not produce such a packet.

### Manifest field reference

- `participants[]`: `id` (slug), `role` (human/ai), `attribution`; AI also requires `provider` (slug) and `model`.
- `contributions[]`: `id`, `participant`, `lane`, `selection`, `file`, `phase` (opening/reply), `recordedAt` (UTC ISO timestamp), `inputSha256` (printed by `check`). An attributed AI contribution adds `provenance`; replies add `replyTo`. No verified choice uses `lane: null`, `selection: "not-recorded"`, and `selectionReason`. Actual selected lane uses `selection: "explicit"`.
- `providerAttempts[]`: `provider`, `lane`, `status` (requested/pending/unavailable/response-recorded), `note`. Only actual archived contributions count toward coverage.
- `lanes`: exact five track entries, each with `status` (no-verified-contribution/recorded).
- `closure`: human decision reference, summary, report path `RESOLVE.md`, dissent list, next questions, and recipient scope (not-for-transfer/approved-public).

## Türkçe özet

Her turda beş ayrı hat vardır: Karanlık, Aydınlık, İnsan, Üç Merkez Birlikte ve Serbest (merkezsiz). İnsan yapay zekâ kullanmadan katılabilir ve her tur için açıkça bir hat seçebilir. Seçim yoksa Serbest sayılmaz. Modeller aynı sabit girdiyi alır; gerçek katkılar ve eksik yanıtlar ayrı kaydedilir. Bir sonraki tura yalnız tamamlanmış, insan kararı kaydedilmiş ve paylaşımına izin verilmiş turun sabitlenmiş açık paketi devredilir. Bu araç yerelde kayıtları hazırlar ve biçim/kapsamı denetler; sağlayıcıya bağlanmaz, web arayüzü veya yayın izni oluşturmaz.
