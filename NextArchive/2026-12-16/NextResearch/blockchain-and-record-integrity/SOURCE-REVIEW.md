# Blockchain and Record Integrity: Source Review

**Date:** 2026-12-06. **Status:** targeted desk research; not a systematic or exhaustive review. [Discussion](../../NextDiscussion/effort-and-contribution/blockchain/README.md) · [Preliminary analysis](../../NextRoadmap/blockchain-and-record-integrity/README.md)

## Papers, projects and supporting references

- [NISTIR 8202, Blockchain Technology Overview](https://csrc.nist.gov/pubs/ir/8202/final) (technical report; [catalog BLOCK](../SOURCE-CATALOG.md#block)): Explains distributed ledger characteristics and design choices for blockchain systems. **Limit:** An overview, not evidence a ledger is necessary, private, or suitable for authorizing human decisions.
- [Sigstore Rekor](https://docs.sigstore.dev/logging/overview/) (open-source project; [catalog REKOR](../SOURCE-CATALOG.md#rekor)): Provides a transparency log for software signing metadata; illustrates verifiable integrity without choosing a blockchain. **Limit:** Software supply-chain context; avoid putting personal or institution-restricted evidence in a public log.
- [W3C PROV Overview](https://www.w3.org/TR/prov-overview/) (standards overview; [catalog PROV](../SOURCE-CATALOG.md#prov)): Describes models linking entities, activities and agents to explain provenance. **Limit:** A provenance relationship can itself be wrong; a model alone does not verify truth or consent.
- [W3C Verifiable Credentials Data Model 2.0](https://www.w3.org/TR/vc-data-model/) (standard; [catalog VC](../SOURCE-CATALOG.md#vc)): Separates issuer, holder and verifier in a model for portable credentials. **Limit:** Checking integrity and issuer does not by itself establish the real-world truth of a claim or a person's intent.

## Implication for NextAgora

Compare signed version history, transparency logs and a ledger against the same requirements; only consider a ledger for an unmet independent-verification need.

## Evidence gap

The literature does not establish ledger necessity. Separate integrity from truth and keep protected data out of public logs. No implementation decision or impact finding follows from this note.
