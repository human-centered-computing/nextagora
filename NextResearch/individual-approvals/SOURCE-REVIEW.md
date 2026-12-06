# Trustworthy Individual Approvals: Source Review

**Date:** 2026-12-06. **Status:** targeted desk research; not a systematic or exhaustive review. [Discussion](../../NextDiscussion/next-ethics/README.md#open-question-can-blockchain-support-person-by-person-approvals) · [Preliminary analysis](../../NextRoadmap/individual-approvals/README.md)

## Papers, projects and supporting references

- [W3C Web Authentication Level 3](https://www.w3.org/TR/webauthn-3/) (technical specification; [catalog WEBA](../SOURCE-CATALOG.md#weba)): Specifies public-key authentication and user verification related to a relying party. **Limit:** Authentication is not a signature on a specific policy decision. Check version and implementation before adoption.
- [NIST SP 800-63B-4 Authentication and Authenticator Management](https://csrc.nist.gov/pubs/sp/800/63/B/4/final) (technical guideline; [catalog NISTID](../SOURCE-CATALOG.md#nistid)): Specifies authentication and authenticator management guidance, including authentication intent. **Limit:** A login assurance reference, not proof of consent to a particular document version.
- [W3C Verifiable Credentials Data Model 2.0](https://www.w3.org/TR/vc-data-model/) (standard; [catalog VC](../SOURCE-CATALOG.md#vc)): Separates issuer, holder and verifier in a model for portable credentials. **Limit:** Checking integrity and issuer does not by itself establish the real-world truth of a claim or a person's intent.
- [Sigstore Rekor](https://docs.sigstore.dev/logging/overview/) (open-source project; [catalog REKOR](../SOURCE-CATALOG.md#rekor)): Provides a transparency log for software signing metadata; illustrates verifiable integrity without choosing a blockchain. **Limit:** Software supply-chain context; avoid putting personal or institution-restricted evidence in a public log.
- [GitHub protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) (product documentation; [catalog GITHUB](../SOURCE-CATALOG.md#github)): Documents required review and controls on changes to shared branches. **Limit:** An implementation pattern; a merge approval does not prove authorship, benefit or institutional authority.

## Implication for NextAgora

Distinguish login, credential verification, attestation of a specific version and authorization to decide. Compare an auditable signed approval workflow with ordinary login; test changes and revocation with synthetic cases.

## Evidence gap

The reviewed specifications and project examples do not establish legal equivalence to an electronic signature or authorize use for secret voting. No implementation decision or impact finding follows from this note.
