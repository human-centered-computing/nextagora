# Contribution Verification: Source Review

**Date:** 2026-12-06. **Status:** targeted desk research; not a systematic or exhaustive review. [Discussion](../../NextDiscussion/effort-and-contribution/verification/README.md) · [Preliminary analysis](../../NextRoadmap/contribution-verification/README.md)

## Papers, projects and supporting references

- [W3C PROV Overview](https://www.w3.org/TR/prov-overview/) (standards overview; [catalog PROV](../SOURCE-CATALOG.md#prov)): Describes models linking entities, activities and agents to explain provenance. **Limit:** A provenance relationship can itself be wrong; a model alone does not verify truth or consent.
- [Huynh and Moreau, ProvStore: a public provenance repository](https://eprints.soton.ac.uk/365509/) (project and research paper; [catalog PROVSTORE](../SOURCE-CATALOG.md#provstore)): Describes a repository for managing and sharing PROV documents. **Limit:** Shows a storage and exchange pattern, not a guarantee of accuracy, privacy or causal impact.
- [W3C Verifiable Credentials Data Model 2.0](https://www.w3.org/TR/vc-data-model/) (standard; [catalog VC](../SOURCE-CATALOG.md#vc)): Separates issuer, holder and verifier in a model for portable credentials. **Limit:** Checking integrity and issuer does not by itself establish the real-world truth of a claim or a person's intent.
- [CHAOSS: Contribution Attribution](https://www.chaoss.community/kb/metric-contribution-attribution/) (open-source project metric; [catalog ATTR](../SOURCE-CATALOG.md#attr)): Offers a way to make authorship, contribution and affiliation visible in open-source records. **Limit:** Recorded attribution misses invisible work and does not settle contested credit.

## Implication for NextAgora

Model a contribution claim, evidence artifact and verifier separately. Test signature, revision, witness and no-evidence cases.

## Evidence gap

Integrity and issuer checks are not substantive verification; the referenced systems supply technical patterns only. No implementation decision or impact finding follows from this note.
