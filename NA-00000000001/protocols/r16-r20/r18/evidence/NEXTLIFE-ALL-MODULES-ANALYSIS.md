# NextLife Module Analysis: All Modules

> **Tarihsel kayıt.** [Sabit kaynak](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/NEXTLIFE-ALL-MODULES-ANALYSIS.md). İçerdiği durum ifadeleri kaynak revizyonuna aittir; güncel uygulama, insan onayı veya bilimsel yayın durumunu göstermez.

**Human proposal and analysis:** Murat Delen. **Interface compilation and verification:** ChatGPT (HumanAI). **Round:** 18, NextAgora NA-00000000001.

## Scope

The catalogue contains 66 design views and 266 modelled handoffs, not 66 running services. NextVoiceCenter and NextVoiceResponse are views, not separate installations. NextCall appears as a synthetic data source, not an independently verified module. The preview uses only synthetic cases and performs no real service operation.

The three entry routes remain distinct: NextVoice records a need or feedback; NextSupport tracks application problems; NextProject drafts a project proposal. NextCollect imports authorized streams into NextData at configured intervals. NextView visualizes the data without modifying the original. People retain their existing rights, and private data requires separate permission. A binding authorized group vote is not the same as a survey or a single-person approval.

## Review and limits

The working [human proposal](https://human-centered-computing.github.io/nextagora/discussion/NA-00000000001/18/nextlife-module-analysis/human/r18-workspaces/index.html) separates summaries and details. A browser check exercised the same synthetic scenario using Simple and Detailed views. No end-to-end service integration, real authorization, deployability, participant outcome, or institutional benefit is established by these checks.

## Module-by-module analysis

### NextLife

- **Functions:** Select a session and institution; Open an authorized workspace; Sign in safely during a module outage.
- **Responsibility boundary:** NextLife owns the workspace shell; each module owns its own work records.
- **Handoff:** Route the session to the module. If the institution or role does not match, return to the start without inferring work ownership or granting access.
- **Outgoing / incoming design links:** NextID, NextRole, NextDesign, NextConfig / NextDesign, NextSupport, NextLife-Framework.
- **Acceptance criterion:** List only authorized work areas when signed in under another institution. Show an alternate entry point during outages without losing the case.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextDesign

- **Functions:** Appearance and language preferences; Consistent access and status indicators; Reversible layout choices.
- **Responsibility boundary:** Defines appearance and component behavior; does not provide case files or assign roles.
- **Handoff:** Reject the design if Simple and Detailed views cannot preserve the same case, revision, and appeal. Users can return to the previous view.
- **Outgoing / incoming design links:** NextLife, NextRole, NextView / NextLife, NextView.
- **Acceptance criterion:** Keep the same case, revision, role, and appeal when changing Compact or Detailed view, language, or panel side. Restore keyboard focus.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextID

- **Functions:** Authentication; Institutional context; Session renewal or revocation.
- **Responsibility boundary:** Manages credentials, sessions, and account references, not a person's entire life record.
- **Handoff:** If identity cannot be verified, do not open case data. If anonymous access is allowed, return to the start without assuming new permissions.
- **Outgoing / incoming design links:** NextConfig, NextRole / NextLife, NextRole, NextOrg, NextPerson, NextConfig, NextLog, NextStorage, NextIntegration, NextDocs, NextForm, NextMessage, NextVote, NextCode, NextApproval, NextContribution, NextAI, NextSetup.
- **Acceptance criterion:** After revoking a session or switching institutions, the old session must not be able to read protected records.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextRole

- **Functions:** Map roles to actions; Check scope and revision; Explain why access was denied.
- **Responsibility boundary:** Owns role and permission assignments and policy. NextID owns identity, and NextOrg owns institutional membership.
- **Handoff:** The server verifies the role at the point of handoff. If the role is lost, preserve the draft and block submission.
- **Outgoing / incoming design links:** NextID, NextOrg, NextAI / NextLife, NextDesign, NextID, NextOrg, NextPerson, NextLog, NextStorage, NextArchive, NextIntegration, NextCollect, NextSearch, NextDocs, NextForm, NextMessage, NextNotify, NextView, NextVoiceCenter, NextVote, NextSupport, NextTask, NextCode, NextApproval, NextAudit, NextLedger, NextContribution, NextReport, NextAI, NextShield, NextCouncil, NextAPI, NextEvidence, NextVision, NextGeo.
- **Acceptance criterion:** Reject submissions from a stale screen after permission is revoked. Keep the personal draft and explain the rejection.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextOrg

- **Functions:** Unit directory; Assign the responsible unit; Correct a handover.
- **Responsibility boundary:** Owns the record of the institutional structure, not authentication or full personal profiles.
- **Handoff:** If no authorized unit can be found, do not transfer the case. The center lead identifies the correct unit.
- **Outgoing / incoming design links:** NextID, NextRole, NextConfig / NextRole, NextPerson, NextVoice, NextVoiceCenter.
- **Acceptance criterion:** Do not hand off the case if no authorized unit is found. After correction, both parties must see the same handoff ID.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextPerson

- **Functions:** Profile and preferred form of address; Self-service corrections; Separate profile from permissions.
- **Responsibility boundary:** Provides the person view and identity mapping. Primary records, such as education or feedback, stay in the relevant module.
- **Handoff:** Keep personal preferences separate from institutional roles. If the person cannot be matched, do not link the case to another identity.
- **Outgoing / incoming design links:** NextID, NextRole, NextOrg, NextIntegration, NextCollect / None specified.
- **Acceptance criterion:** Let people correct their profile without granting new roles or changing someone else's record.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextConfig

- **Functions:** Version and environment records; Separate defaults from institution settings; Safe rollback.
- **Responsibility boundary:** Owns institutional configuration, not product code, primary business records, or authentication.
- **Handoff:** Reassess risk when the active configuration changes. Allow rollback to the previous safe setting.
- **Outgoing / incoming design links:** NextSetup, NextID / NextLife, NextID, NextOrg, NextStorage, NextIntegration, NextNotify, NextAI, NextDevOps, NextSetup, NextCatalog.
- **Acceptance criterion:** Roll back a bad settings revision in isolation. Settings for institution A must not affect institution B.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextLog

- **Functions:** Event identification; Minimal event records; Authorized trace export.
- **Responsibility boundary:** Records events without validating whether they were correct or beneficial.
- **Handoff:** Route the event trace to technical follow-up. A log entry is not proof of human benefit or evidence of a decision.
- **Outgoing / incoming design links:** NextID, NextRole, NextMonitor, NextAudit / NextMonitor, NextIntegration, NextFlow, NextApproval, NextAudit, NextSecurity.
- **Acceptance criterion:** Match the source event to its log ID. Keep sensitive text out of logs, and never close a case based on a log alone.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextMonitor

- **Functions:** Monitor health and dependencies; Alert on outages; Verify recovery.
- **Responsibility boundary:** Provides operational signals. NextSetup owns installation and the module lifecycle.
- **Handoff:** Offer another channel if the service is unavailable. Restored service health does not automatically close a person's case.
- **Outgoing / incoming design links:** NextLog, NextSetup / NextLog, NextDevOps, NextSetup.
- **Acceptance criterion:** Distinguish an unavailable service from a working catalog card. Do not close open cases automatically when service resumes.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextStorage

- **Functions:** Object and revision references; Permission-based uploads and reads; Restore previous versions.
- **Responsibility boundary:** Owns file bytes. NextDocs owns the document's meaning in the workflow, and NextArchive owns archival policy.
- **Handoff:** Provide an expiring reference to authorized evidence. Reassess even the summary if access is revoked.
- **Outgoing / incoming design links:** NextID, NextRole, NextConfig / NextData, NextArchive, NextCollect, NextDocs, NextVision.
- **Acceptance criterion:** An authorized user must be able to download the same file with the same digest after restart. Block unauthorized access and quarantined files.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextData

- **Functions:** Map sources and units; Flag quality issues and missing values; Share only the minimum necessary measurement.
- **Responsibility boundary:** Owns data definitions and governance. Domain records and raw content stay in the source system.
- **Handoff:** If the measurement source, unit, or time range does not match, do not pass the data to NextResult as verified.
- **Outgoing / incoming design links:** NextEthics, NextStorage, NextIntegration, NextCollect, NextEvidence / NextArchive, NextCollect, NextSearch, NextKnowledge, NextForm, NextView, NextVote, NextReport, NextShield, NextEthics, NextVision, NextAgro, NextEnergy, NextGeo, NextIoT, NextWater.
- **Acceptance criterion:** Remove datasets with revoked consent from search and new exports. Keep the source version visible.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextArchive

- **Functions:** Retention decisions; Authorized archive retrieval; Preservation for appeals and disposal review.
- **Responsibility boundary:** Owns the archive lifecycle, not active product records.
- **Handoff:** Follow the retention procedure when the period expires. If an active appeal requires preservation, record a separate lawful preservation decision.
- **Outgoing / incoming design links:** NextStorage, NextData, NextRole, NextAudit / None specified.
- **Acceptance criterion:** Restore records according to retention and permission rules. Do not permit unauthorized deletion or reopening.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextIntegration

- **Functions:** Map fields and identities; Confirm acceptance by recipient; Retry and error queue.
- **Responsibility boundary:** Owns the connection and transfer contract, not the source record or business decision.
- **Handoff:** Do not mark delivery complete until the recipient accepts the same event and revision. Retry without processing it twice.
- **Outgoing / incoming design links:** NextID, NextRole, NextConfig, NextLog / NextPerson, NextData, NextCollect, NextSearch, NextFlow, NextArchitecture, NextAPI.
- **Acceptance criterion:** A repeated event must yield just one result. Show the recipient's rejection at the source.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextCollect

- **Functions:** Connect to an authorized source API; Collect streaming data at defined intervals; Send new records to NextData with source and timestamp.
- **Responsibility boundary:** NextCollect keeps the collection schedule and transfer trace. NextData owns the data catalog and quality management. This flow excludes unauthorized or personal data.
- **Handoff:** At each interval, send only new, authorized records to NextData. Stop if permission is revoked, and do not add duplicates.
- **Outgoing / incoming design links:** NextIntegration, NextData, NextStorage, NextRole / NextPerson, NextData, NextVision.
- **Acceptance criterion:** Import new records from an authorized API into NextData exactly once on the selected schedule. Stop importing if permission is revoked.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextSearch

- **Functions:** Permission-based indexing; Show source and revision; Remove results when access ends.
- **Responsibility boundary:** The search index is derived. The source module is responsible for the accuracy of the record.
- **Handoff:** A search result only indicates that a record can be found. Recheck access with the source module.
- **Outgoing / incoming design links:** NextRole, NextIntegration, NextData / NextKnowledge.
- **Acceptance criterion:** Show the source of authorized results. Do not leak unauthorized documents through titles, snippets, or result counts.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextKnowledge

- **Functions:** Link concepts to sources; Record alternative interpretations; Challenge outdated information.
- **Responsibility boundary:** Curates and explains knowledge. Does not own documents or research evidence.
- **Handoff:** Show the source trace for a term or previous proposal. Reopen any contradiction during case analysis.
- **Outgoing / incoming design links:** NextDocs, NextSearch, NextData, NextAI / None specified.
- **Acceptance criterion:** Do not present expired information as current. Let users open the source revision and report errors.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextDocs

- **Functions:** Document drafts and revisions; Review and access; Evidence-based updates.
- **Responsibility boundary:** Owns the editorial lifecycle; the raw object stays in NextStorage.
- **Handoff:** If the document revision changes, revisit the approval and the outcome claim based on it.
- **Outgoing / incoming design links:** NextStorage, NextID, NextRole, NextApproval / NextKnowledge.
- **Acceptance criterion:** Distinguish the document revision, file version, and approved copy. Prevent publication of an outdated revision.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextForm

- **Functions:** Accessible forms and previews; Validation and draft preservation; Alternative submission.
- **Responsibility boundary:** Owns the form schema and submission record. It does not decide the institution's outcome on an application.
- **Handoff:** If a person cannot complete a field, offer another submission channel without blocking the process. A form submission is not a project.
- **Outgoing / incoming design links:** NextID, NextRole, NextData, NextFlow / None specified.
- **Acceptance criterion:** Reject submissions from outdated forms, retain valid fields in the draft, and never turn sample data into a real submission.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextMessage

- **Functions:** Messages and conversations; Recipient permissions and delivery; Correction and retention policy.
- **Responsibility boundary:** Owns messages and conversations, not case tasks or decisions.
- **Handoff:** Two-way correspondence stays with the content owner. If it cannot be delivered, offer the person another channel.
- **Outgoing / incoming design links:** NextID, NextRole, NextNotify / NextNotify, NextVoice, NextVoiceResponse, NextSupport.
- **Acceptance criterion:** Deliver institutional messages only to authorized recipients. Prevent misdelivery and silent duplicates.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextNotify

- **Functions:** Choose channels and preferences; Sent and delivered statuses; Fallback for missed notifications.
- **Responsibility boundary:** Owns the notification queue and delivery channel, not the decision or work content.
- **Handoff:** Delivered, read, and acted on are distinct. A notification failure does not silently end the process.
- **Outgoing / incoming design links:** NextMessage, NextRole, NextConfig / NextMessage, NextTask.
- **Acceptance criterion:** Produce a single alert for repeated events. Do not reveal alert details after permission is lost.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextView

- **Functions:** Case views and filters; Return to source context; Keep visibility separate from permission.
- **Responsibility boundary:** Visualizes authorized data from NextData without changing the raw records; preserves the source and measurement details.
- **Handoff:** A display filter does not change who owns the record. Return to the source if a record appears to be missing.
- **Outgoing / incoming design links:** NextDesign, NextData, NextRole, NextResult / NextDesign.
- **Acceptance criterion:** Changing the view must not alter the work record. Apply the saved preference for the same person and institution on a different device.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextVoice

- **Functions:** Keep the person's original words; Classify information, work, and needs; Respond and reopen.
- **Responsibility boundary:** Keeps original feedback, its status, and authorized follow-up. Tasks belong to NextTask, projects to NextProject, and impact measurement to NextResult.
- **Handoff:** Keep the person's words intact. Do not start a project automatically before verifying whether the issue concerns information, operations, or a structural need.
- **Outgoing / incoming design links:** NextVoiceCenter, NextOrg, NextTask, NextProject, NextMessage, NextResult, NextDeveloper / NextVoiceCenter, NextSupport, NextTask, NextResult, NextHumanCenteredTransformationArchitect, NextCity.
- **Acceptance criterion:** Preserve the person's original wording and correction history. Direct help must not require creating a project.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextVoiceCenter

- **Functions:** Department triage queue; Reasoned assignment or handoff; Escalate exceptions to an authorized person.
- **Responsibility boundary:** The central NextVoice case workspace. It does not create a separate product or primary record.
- **Handoff:** Explain department assignments and make them reversible. Return unauthorized assignments to the center owner.
- **Outgoing / incoming design links:** NextVoice, NextOrg, NextRole / NextVoice, NextVoiceResponse.
- **Acceptance criterion:** Center staff can see only requests in their assigned scope. Acceptance or return must not change the original wording.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextVoiceResponse

- **Functions:** Staff response; Correction or withdrawal by the person; Independent review referral.
- **Responsibility boundary:** The NextVoice staff workspace. It does not alter the person's original statement.
- **Handoff:** The recipient can correct or reopen a response. Staff cannot confirm the outcome on the person's behalf.
- **Outgoing / incoming design links:** NextVoiceCenter, NextMessage, NextTask, NextProject / None specified.
- **Acceptance criterion:** Show the applicant the response and its revision in the same record. A response must not close off their right to appeal.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextVote

- **Functions:** Questions and choices; Eligible participants; Separate minority views from the result.
- **Responsibility boundary:** Records and aggregates votes or survey responses. Separate authorization determines whether the result is binding.
- **Handoff:** The distribution of views informs analysis. A majority vote does not extinguish a minority appeal or individual right.
- **Outgoing / incoming design links:** NextID, NextRole, NextData, NextResult, NextProject / NextResult, NextEvidence.
- **Acceptance criterion:** Distinguish an eligible unique vote from a retry. Do not reveal voters' identities through results.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextSupport

- **Functions:** Help with product use; Technical issue reproduction and tracking; Link a separate institutional need.
- **Responsibility boundary:** Keeps software support records. NextVoice is the entry point for general institutional needs.
- **Handoff:** Track application errors in a technical ticket. If the underlying need persists, link it to NextVoice with the person's permission.
- **Outgoing / incoming design links:** NextLife, NextMessage, NextRole, NextAI, NextVoice, NextDeveloper / None specified.
- **Acceptance criterion:** Send application failures to separate support tickets. Do not close institutional issues as if they were support tickets.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextDeveloper

- **Functions:** Separate the problem from assumptions; Try non-software, evidence-gathering, and software options; Hand off options with reasons.
- **Responsibility boundary:** Explores solutions, runs trials, and prepares delivery. NextRoadmap owns the canonical analysis, NextProject manages delivery, and NextCode owns code.
- **Handoff:** Test alternatives against evidence. Send recurring structural needs to NextRoadmap for analysis without delaying urgent help with a deadline.
- **Outgoing / incoming design links:** NextAI, NextRoadmap, NextAgora, NextProject, NextCode, NextHuman, NextAudit, NextResult / NextSupport, NextRoadmap, NextProject, NextCode, NextArchitecture, NextOpenSource, NextHumanCenteredTransformationArchitect, NextLife-Framework, NextVoice.
- **Acceptance criterion:** Show an alternative without software for the same need. Do not reuse an old approval when new evidence appears.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextRoadmap

- **Functions:** Canonical problem and acceptance criteria; Version assumptions and counterevidence; Reopen the plan.
- **Responsibility boundary:** The authoritative analysis index for project work. It is not the workflow engine.
- **Handoff:** Link reasoning and counterevidence in the analysis. Do not rely on an earlier approval if a change affects implementation.
- **Outgoing / incoming design links:** NextDeveloper, NextAgora, NextProject, NextResult / NextDeveloper, NextAgora, NextProject, NextArchitecture, NextOpenSource, NextHumanCenteredTransformationArchitect, NextArticle, NextEvidence, NextCity, NextLawyer.
- **Acceptance criterion:** Distinguish proposals, accepted analyses, and current releases. Make the evidence behind each decision accessible.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextAgora

- **Functions:** Evidence-linked discussion; Alternatives and reservations; Non-binding handoff to authorized analysis.
- **Responsibility boundary:** Keeps a record of the discussion and its rounds. It is not a final operating decision or field evidence.
- **Handoff:** Discuss disagreement using a summary safe to share publicly. Send the proposal back to analysis; it does not grant permission.
- **Outgoing / incoming design links:** NextRoadmap, NextEthics, NextArticle, NextCouncil / NextDeveloper, NextRoadmap, NextCouncil, NextArticle, NextEvidence, NextCity.
- **Acceptance criterion:** Attribute human and AI contributions accurately. Do not silently change past records when a round is locked.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextProject

- **Functions:** Owner, scope, and stage; Delivery and rollback plan; Authorized revision changes.
- **Responsibility boundary:** Manages the project lifecycle and stages. NextDeveloper handles technical trials, and NextResult measures human outcomes.
- **Handoff:** Carry out only the authorized scope. Do not close a case on delivery alone when the impact is unmeasured.
- **Outgoing / incoming design links:** NextTask, NextApproval, NextRoadmap, NextDeveloper, NextResult / NextVoice, NextVoiceResponse, NextDeveloper, NextRoadmap, NextTask, NextCode, NextResult, NextHumanCenteredTransformationArchitect, NextCity, NextAgro, NextGeo, NextVote, NextApproval.
- **Acceptance criterion:** Create a project only from the correct revision of an authorized decision. A retry must not create another project.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextTask

- **Functions:** Time-bound work and owner; Acceptance check; Reopen or escalate.
- **Responsibility boundary:** Keeps task and follow-up records. Decision ownership comes from the source module.
- **Handoff:** Carry out short tasks with an owner and acceptance criteria. A task does not confer project authority.
- **Outgoing / incoming design links:** NextVoice, NextProject, NextFlow, NextNotify, NextRole / NextVoice, NextVoiceResponse, NextProject, NextFlow.
- **Acceptance criterion:** Link a task reassignment to the person who accepts it. Completing a task must not automatically close the human impact assessment.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextCode

- **Functions:** Code, repositories, and hosting; Change review; Reversible releases.
- **Responsibility boundary:** Keeps source code, delivery history, and local Git work. Institution configuration and approval gates are separate.
- **Handoff:** Record the release, review, and hosting. Do not open a coding task if software is unnecessary; without production authorization, keep it as a candidate.
- **Outgoing / incoming design links:** NextDeveloper, NextProject, NextID, NextRole, NextDevOps / NextDeveloper, NextDevOps.
- **Acceptance criterion:** Do not create a repository for a no-code path. When code is needed, show reviewable changes, tests, and authorized handoff separately.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextResult

- **Functions:** Baseline and target; Human outcomes and measures that could disprove a claim; Return failures to the case.
- **Responsibility boundary:** Keeps the scope and record of human-benefit evaluation. It does not close tasks.
- **Handoff:** Define the baseline and access criteria first. If the solution does not work, reopen a new case revision and retain the negative finding.
- **Outgoing / incoming design links:** NextVoice, NextVote, NextProject, NextAudit, NextReport / NextView, NextVoice, NextVote, NextDeveloper, NextRoadmap, NextProject, NextAudit, NextReport, NextHuman, NextHumanCenteredTransformationArchitect, NextEvidence, NextCity, NextEnergy, NextWater.
- **Acceptance criterion:** Record queue reduction and access verification separately. Return negative or uncertain results for review.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextFlow

- **Functions:** Events and conditions; Safe waiting states; Retries and human approval gates.
- **Responsibility boundary:** Tracks the execution state of a workflow instance. Task and decision ownership stay with the source module.
- **Handoff:** Handle handshakes and time limits. Stop unauthorized transitions and do not skip steps that require human judgment.
- **Outgoing / incoming design links:** NextIntegration, NextApproval, NextTask, NextLog / NextForm, NextTask.
- **Acceptance criterion:** Use the correct case revision when retrying a workflow step. Do not mark a failed handoff complete.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextApproval

- **Functions:** Review and decision owner; Reasoned approval for the exact revision; Revocation and renewed approval.
- **Responsibility boundary:** Keeps the approval record. It is neither the decision maker nor the owner of the authorization policy.
- **Handoff:** Bind the decision maker to the exact revision. Request new approval when scope changes or permission is withdrawn.
- **Outgoing / incoming design links:** NextID, NextRole, NextCouncil, NextEthics, NextLog, NextProject / NextDocs, NextProject, NextFlow, NextLedger, NextCouncil, NextEthics, NextArticle, NextEvidence.
- **Acceptance criterion:** Let authorized people approve only the complete revision. A new revision does not inherit earlier approval.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextAudit

- **Functions:** Sampling and scope; Independent decision trail; Return findings and follow up.
- **Responsibility boundary:** Keeps audit findings and the control trail. It does not manage raw source records.
- **Handoff:** Review the decision trail using an independent sample. Return systemic findings to their owner without taking over the case.
- **Outgoing / incoming design links:** NextLog, NextEvidence, NextLedger, NextRole, NextResult / NextLog, NextArchive, NextDeveloper, NextResult, NextLedger, NextContribution, NextReport, NextHuman, NextCouncil, NextEthics, NextSecurity, NextEvidence, NextHumanAI.
- **Acceptance criterion:** Distinguish the event trail from the audit finding. Limit auditor access to authorized evidence and keep corrections open.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextLedger

- **Functions:** Digest commitment; Verification records; Exclude personal content.
- **Responsibility boundary:** Keeps a shared integrity trail. The source module retains the document and the assessment of its contribution.
- **Handoff:** If needed, keep only the verification digest or reference. A ledger does not legitimize personal content or a flawed decision.
- **Outgoing / incoming design links:** NextContribution, NextApproval, NextAudit, NextRole / NextAudit, NextContribution, NextLifeCoin.
- **Acceptance criterion:** Verify that the local reference returns the same digest. Do not write sensitive records to the ledger or assume write access.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextContribution

- **Functions:** Declare a contribution; Attribution and consent; Withdrawal and appeal.
- **Responsibility boundary:** Keeps contribution and visibility history. It does not automatically judge the worth of the work or the person.
- **Handoff:** People confirm their own contribution. Visibility changes do not prove effectiveness or ownership.
- **Outgoing / incoming design links:** NextID, NextRole, NextAudit, NextLedger / NextLedger, NextLifeCoin.
- **Acceptance criterion:** Let people confirm their own contributions. Enforce revocation of visibility or sharing, and do not bypass human approval.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextReport

- **Functions:** Source-linked reporting; Separate plan, execution, and impact; Distribution with privacy controls.
- **Responsibility boundary:** Keeps publication records for reports. It does not replace the owners of measurements or source data.
- **Handoff:** Report delivery, impact, and uncertainty separately. Do not share data externally without authorization.
- **Outgoing / incoming design links:** NextResult, NextData, NextAudit, NextRole / NextResult.
- **Acceptance criterion:** Show the metric denominator, date range, and source. Exclude out-of-scope records.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextAI

- **Functions:** Authorized summaries and queries; Alternatives and uncertainty; Human editing or rejection.
- **Responsibility boundary:** Routes models and reports their operating state. It does not own business, project, or ethics decisions.
- **Handoff:** Keep drafts editable and linked to sources. A person can reject the draft; mistakes return decisions to human review.
- **Outgoing / incoming design links:** NextShield, NextID, NextRole, NextConfig / NextKnowledge, NextSupport, NextDeveloper, NextShield, NextTeach, NextHumanAI, NextRole.
- **Acceptance criterion:** Select only active providers. Do not send protected data without filtering or treat recommendations as human decisions.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextShield

- **Functions:** Classify and mask data; Block protected outbound requests; Restore masked values using authorized context.
- **Responsibility boundary:** Filtering and restoration only. Not a personal data store or an AI provider.
- **Handoff:** Block outbound protected requests unless data is classified and protected. Masking does not authorize transmission.
- **Outgoing / incoming design links:** NextAI, NextRole, NextData, NextEthics / NextAI, NextEthics.
- **Acceptance criterion:** Block external transmission of protected content if filtering is unavailable. Separately verify the public-data path and the absence of persistent records.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextHuman

- **Functions:** Assess human impact; Identify who bears the burden; Reopen for review.
- **Responsibility boundary:** Records human-centered checks and assessments. It does not run models or grant approvals.
- **Handoff:** Review human impact and access to appeals. This does not substitute for authorized project execution or model recommendations.
- **Outgoing / incoming design links:** NextHumanAI, NextEthics, NextAudit, NextResult, NextCouncil / NextDeveloper, NextHumanAI.
- **Acceptance criterion:** Tie human decisions to explicit records. Block access to others' assessments and prevent automatic approval.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextCouncil

- **Functions:** Authorized, independent appeals; Recusals and conflicts of interest; Reasoned decisions.
- **Responsibility boundary:** Council review and authority. Technical signatures and approval mechanisms are separate.
- **Handoff:** Conflicts of interest and disputes over rights require a reasoned human decision. Keep applications and independent appeals separate.
- **Outgoing / incoming design links:** NextApproval, NextEthics, NextRole, NextAgora, NextAudit / NextAgora, NextApproval, NextHuman, NextEthics, NextArticle.
- **Acceptance criterion:** Record conflicts of interest and recusals. A council decision must not close the individual appeal path, or vice versa.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextEthics

- **Functions:** Ethical principles and effective versions; Review exceptions; Maintain baseline safeguards.
- **Responsibility boundary:** Links ethical cases and decisions. Formal authority remains with authorized people or councils.
- **Handoff:** Turn ambiguous norms into explicit ethical questions. Do not exceed case-specific permissions before the rule takes effect.
- **Outgoing / incoming design links:** NextCouncil, NextApproval, NextData, NextShield, NextAudit / NextData, NextAgora, NextApproval, NextShield, NextHuman, NextCouncil, NextHumanAI, NextLawyer, NextLifeCoin.
- **Acceptance criterion:** Show the policy version and reasons for exceptions. Institutional settings cannot weaken baseline protections.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextSecurity

- **Functions:** Record defensive risks; Authorized fixes and safeguards; Track residual risk.
- **Responsibility boundary:** Security assessment records. They do not grant permission to act on production systems.
- **Handoff:** Send defensive findings to the authorized owner. Risk acceptance is not proof of safety or user benefit.
- **Outgoing / incoming design links:** NextArchitecture, NextDevOps, NextAudit, NextLog / NextArchitecture, NextDevOps, NextVision, NextIoT.
- **Acceptance criterion:** Show scope boundaries and escalation status. Do not expose sensitive operational details in the findings view.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextArchitecture

- **Functions:** Dependencies and alternatives; Compatibility decisions; Safe change planning.
- **Responsibility boundary:** Architecture decisions and contracts. Product code and approvals remain with their respective owners.
- **Handoff:** Revisit the alternatives when a solution exceeds scale or dependency limits. An architecture diagram does not authorize work.
- **Outgoing / incoming design links:** NextRoadmap, NextDeveloper, NextSecurity, NextIntegration / NextSecurity, NextOpenSource, NextLife-Framework.
- **Acceptance criterion:** List affected contracts and rollback plans when dependencies change, and link them to the task owner.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextDevOps

- **Functions:** Environment and deployment controls; Version rollback; Operational evidence.
- **Responsibility boundary:** Tracks operational changes without taking ownership of code or projects.
- **Handoff:** Tie rollback to a version. If operational indicators fail to recover, return to a safe state and leave human impact assessment to NextResult.
- **Outgoing / incoming design links:** NextCode, NextSetup, NextMonitor, NextConfig, NextSecurity / NextCode, NextSecurity.
- **Acceptance criterion:** Rehearse installation and rollback using the same pinned versions. Keep deployment and impact statuses separate.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextOpenSource

- **Functions:** Review components and licenses; Link sources and versions; Choose an alternative or adaptation.
- **Responsibility boundary:** Tracks upstream research and adaptations. It does not own the decision or product release.
- **Handoff:** If a component fails sustainability or license review, consider adaptations or options that do not require software.
- **Outgoing / incoming design links:** NextRoadmap, NextArchitecture, NextDeveloper / None specified.
- **Acceptance criterion:** Verify the source, version, and license trail. Do not count upstream dependency tests as NextLife acceptance tests.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextHumanCenteredTransformationArchitect

- **Functions:** Frame human needs; Facilitate comparison of alternatives; Ask how people benefit.
- **Responsibility boundary:** Expert analysis and methods, not binding authority, licensed professional status, or a personal profile.
- **Handoff:** This is a human role. It considers alternatives and impact together without granting automatic privileges or creating separate data records.
- **Outgoing / incoming design links:** NextVoice, NextRoadmap, NextDeveloper, NextProject, NextResult / None specified.
- **Acceptance criterion:** People without software expertise must be able to describe the need and its human impact. Do not require a project or code.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextAPI

- **Functions:** API contracts; Show synthetic examples and errors; Return issues to the service owner.
- **Responsibility boundary:** API documentation and test catalog. Domain data remains with the domain module.
- **Handoff:** Return failing contract tests to the provider. Validating with sample data does not create a real work record or grant permission to open one.
- **Outgoing / incoming design links:** NextIntegration, NextRole / None specified.
- **Acceptance criterion:** Verify that the contract, permissions, and error responses match. The sample test must not offer live writes.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextArticle

- **Functions:** Record articles and versions; Link review to evidence; Publish with human approval.
- **Responsibility boundary:** Article, review, and publication versions, not raw data or council authority.
- **Handoff:** Link research claims to evidence and a revision. Keep the article a draft unless human review is distinct from publication.
- **Outgoing / incoming design links:** NextAgora, NextRoadmap, NextCouncil, NextApproval, NextEvidence / NextAgora.
- **Acceptance criterion:** Make the LaTeX and source version reproducible. Never present internal checks as peer review or journal acceptance.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextSetup

- **Functions:** Installation inventory; Pinned plans and health checks; Rollbacks.
- **Responsibility boundary:** Installation tasks and module lifecycle. NextConfig owns institution settings; NextMonitor owns monitoring.
- **Handoff:** Do not enable a module without installation approval, a pinned version, and a rollback plan. A green status does not grant permission to work.
- **Outgoing / incoming design links:** NextCatalog, NextConfig, NextID, NextMonitor / NextConfig, NextMonitor, NextDevOps, NextCatalog.
- **Acceptance criterion:** Show installed, visible in menu, and healthy as separate states. Do not activate without user approval.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextCatalog

- **Functions:** Catalog capabilities and products; Identify owners and dependencies; Retire outdated entries.
- **Responsibility boundary:** Installation reference, not the NextDesign menu catalog or live service status.
- **Handoff:** Link each discovered product to an authorized source. Match duplicate definitions without adding duplicate menu entries.
- **Outgoing / incoming design links:** NextSetup, NextConfig / NextSetup.
- **Acceptance criterion:** Distinguish files, cards, and installations. Do not count aliases twice, and show the source of each status.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextEvidence

- **Functions:** Evidence IDs and revisions; Distinguish findings, plans, and references; Restrict sharing.
- **Responsibility boundary:** Evidence references and access controls. The owner retains the raw source when needed.
- **Handoff:** Distinguish evidence from plans. Return unsupported claims for further analysis and do not expose raw content to everyone.
- **Outgoing / incoming design links:** NextAudit, NextResult, NextRoadmap, NextAgora, NextRole, NextApproval, NextVote / NextAudit, NextArticle, NextData.
- **Acceptance criterion:** Check evidence provenance and revision. Do not expose previews or sharing links without permission.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextVision

- **Functions:** Capture images and assess quality; Extract uncertain findings; Human verification.
- **Responsibility boundary:** Image-processing product and experiment records. NextView handles display; NextResult handles human impact.
- **Handoff:** Label image findings with uncertainty and source information. Do not make automatic decisions about people.
- **Outgoing / incoming design links:** NextData, NextRole, NextStorage, NextSecurity, NextCollect / None specified.
- **Acceptance criterion:** Distinguish measurements from model predictions using a synthetic image. Do not initiate action without permission and human verification.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextTeach

- **Functions:** Personalized topics; Examples and exercises; Verify learning separately.
- **Responsibility boundary:** Learning content and methods, not an official competency or achievement record.
- **Handoff:** Offer learning support without making it a prerequisite for accessible help or appeals.
- **Outgoing / incoming design links:** NextAI / None specified.
- **Acceptance criterion:** Let each person proceed according to their goal and pace. Do not report sample output as a learning outcome.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextCity

- **Functions:** Route urban needs; Identify the authorized institution's scope; Report the outcome to residents.
- **Responsibility boundary:** NextRoadmap holds the official project analysis. This module does not own institutional operations.
- **Handoff:** Without an authorized institution and consent, keep the urban pilot at proposal stage. Do not broadcast residents' complaints indiscriminately.
- **Outgoing / incoming design links:** NextAgora, NextVoice, NextRoadmap, NextProject, NextResult / None specified.
- **Acceptance criterion:** Keep sources and human review available for synthetic incidents or missing data. Do not open a real city record.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextHumanAI

- **Functions:** Analyze and prepare drafts with authorized AI agents; Show evidence and uncertainty; Prohibit automated decisions.
- **Responsibility boundary:** AI assistance report within the NextHuman framework. Humans retain decision authority.
- **Handoff:** Keep AI-assisted assessments as proposals for human review. The system does not sign for NextHuman or an authorized person.
- **Outgoing / incoming design links:** NextAI, NextHuman, NextAudit, NextEthics / NextHuman.
- **Acceptance criterion:** Do not fetch workspace data automatically. List only active providers and do not act automatically on recommendations.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextLawyer

- **Functions:** Refer matters for expert legal review; Define scope and human oversight; Confirm applicability.
- **Responsibility boundary:** Legal analysis notes, not formal actions or professional decisions.
- **Handoff:** Refer legal matters to qualified human specialists. A model recommendation grants no legal authority and makes no legal decision.
- **Outgoing / incoming design links:** NextEthics, NextRoadmap / None specified.
- **Acceptance criterion:** Identify the source and jurisdiction. Do not present drafts as professional advice or use them to initiate legal action automatically.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextLifeCoin

- **Functions:** Symbolic recognition and consent; Appeals and visibility; Clarify that recognition confers no payments or rights.
- **Responsibility boundary:** Pilot concept. NextContribution holds contribution records; NextLedger holds receipts.
- **Handoff:** Base symbolic recognition on assessment, not on hours worked. It does not imply payment or transfer of economic value.
- **Outgoing / incoming design links:** NextContribution, NextLedger, NextEthics / None specified.
- **Acceptance criterion:** Do not present contribution recognition as money, a transferable asset, or a benefit owed. Keep appeals and human approval available.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextLife-Framework

- **Functions:** Track module contracts; Compatibility review; Migration planning.
- **Responsibility boundary:** Framework contracts, not a runnable product service.
- **Handoff:** If versions are incompatible, first identify the owner and rollback path.
- **Outgoing / incoming design links:** NextLife, NextArchitecture, NextDeveloper / None specified.
- **Acceptance criterion:** When a contract changes, show the affected module and rollback path separately.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextAgro

- **Functions:** Capture field needs; Measurement-based options; Expert review.
- **Responsibility boundary:** Agricultural work notes, not automatic field commands.
- **Handoff:** Measurements go through NextData; recommendations go to a field specialist for review.
- **Outgoing / incoming design links:** NextWater, NextIoT, NextData, NextProject / NextWater.
- **Acceptance criterion:** Keep raw measurements, recommendations, and human-verified results distinct.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextEnergy

- **Functions:** Compare generation and consumption; Check units; Forecast uncertainty.
- **Responsibility boundary:** Energy analysis, not grid or device control.
- **Handoff:** Show the meter and inverter sources with valid units. Leave the decision to a person.
- **Outgoing / incoming design links:** NextIoT, NextData, NextResult / NextIoT.
- **Acceptance criterion:** Keep measurements and forecasts separate. Do not interpret missing meter data as zero.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextGeo

- **Functions:** Select spatial layers; Coordinate provenance; Restricted-layer warning.
- **Responsibility boundary:** Map context, not a deed or proof of ownership.
- **Handoff:** Link an authorized equivalent with a known source to the project without sharing the restricted layer.
- **Outgoing / incoming design links:** NextData, NextRole, NextProject / None specified.
- **Acceptance criterion:** Show the source and coordinate system. Keep unauthorized layers hidden.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextIoT

- **Functions:** Ingest device readings; Check calibration and units; Identify late data.
- **Responsibility boundary:** Raw telemetry records, not automatic or unrestricted device commands.
- **Handoff:** Pass timestamped measurements with units and revisions to the domain module through NextData.
- **Outgoing / incoming design links:** NextData, NextWater, NextEnergy, NextSecurity / NextAgro, NextEnergy, NextWater.
- **Acceptance criterion:** Distinguish late, duplicate, and missing measurements. Do not issue commands.
- **Verification status:** Design analysis only; the service workflow has not been verified here.

### NextWater

- **Functions:** Water availability and balance; Irrigation options; Distinguish measurement errors.
- **Responsibility boundary:** Water analysis, not approval for drinking or direct device commands.
- **Handoff:** Authorized non-personal measurements can be added to any work step via NextData.
- **Outgoing / incoming design links:** NextIoT, NextData, NextAgro, NextResult / NextAgro, NextIoT.
- **Acceptance criterion:** Show irrigation recommendations, suspected leaks, and measurement errors separately.
- **Verification status:** Design analysis only; the service workflow has not been verified here.
