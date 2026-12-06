# NextAgora interface analysis

- **Status:** proposed design, not a live interface. Only NextAgora documentation is in scope.
- **Baseline checked:** NextAgora main at `a1dbcd5` has six documented workspaces. NextDesign main contains a NextAgora developer-documentation snapshot; no separately named Agora application screen was found in that repository tree. This is not a claim about the live installation. The [NextRoadmap analysis](https://github.com/human-centered-computing/nextroadmap/blob/main/NextAgora/ANALYSIS.md) treats an integrated service as unverified.

## Recommendation: topics first, workspaces second

The homepage answers “What are we discussing, and where can I help?” rather than reproducing a directory browser. Use the shared NextLife shell if implemented later; within Agora use one local navigation row: **Next Discussion**, **Next Research**, **Next Ideas**, **Next Article**, **Next Roadmap**, **Next Project**. Keep their current repository paths, including `ideas/` for Next Ideas. All views show or link the same source records, not duplicates.

### 1. Home

- Primary action **Open a discussion**; read-only users see **Browse discussions** instead.
- Search authorized titles and topic summaries; filter by focus module, topic status and followed topics. Default to recent activity, with a clearly marked resolved filter. No global exposure of hidden topics.
- Each topic row shows title, one-sentence question, status, last activity, and published count only for records the current user may see. Proposed topic states: **open**, **under review**, **resolved**, **archived**. Evidence review has a separate status; a resolved thread does not mean its claims are verified.
- Empty states offer “clear filters” or the next allowed action; show loading, denied, and unavailable distinctly.

### 2. Topic page

- Header: question, focus module, owner or moderator if assigned, status, and a shareable authorized link.
- **Discussion**: default tab. Display the question and ordered contributions. Make counterarguments and unresolved questions visible. Stable comment links; edits retain authorship and revision history.
- **Research**: show relevant paper, report, project or dataset cards, with source, finding, relevance, limits and review status. Search and link an existing card before creating a new one.
- **Outputs**: link compatible Next Ideas, article drafts, preliminary analyses and project candidates. Add a specific output only if useful. Give it context with a backlink to the topic and referenced evidence.
- Desktop may show a research summary beside the discussion. Mobile stacks these sections as keyboard-accessible tabs in reading order, with no horizontal scroll.
- Compact TR wireframe: `Konu ara | Modül | Durum | + Tartışma aç` → `Konu başlığı · Açık` → `Tartışma | Araştırma | Çıktılar` → `Görüş yaz / Kaynak bağla / Çıktı taslağı oluştur`.

### 3. Boundaries and actions

| Workspace | What it owns in Agora | Typical action |
| --- | --- | --- |
| Next Discussion | Question, contributions, objections, synthesis | Open a discussion or reply |
| Next Research | Source review and references | Link a reviewed source or propose a source |
| Next Ideas | A concise, revisable proposal | Save an idea with its originating topic |
| Next Article | Research and early manuscript material | Open or link an article draft |
| Next Roadmap | Preliminary analysis and open assumptions | Record analysis for later review |
| Next Project | Candidate, next step, scope and evaluation plan | Prepare a project candidate |

Do not require every discussion to yield an output. A contributor can propose; a moderator can resolve or reopen with a recorded reason; an authorized editor can mark a source reviewed. Use server-side institution and record permissions for any future integration, including search, counts, source previews and direct links. An output never automatically publishes, creates a work item, or transfers to another module. No participant data or credentials in Git.

## First pilot and acceptance

1. **Read-only prototype** using the [Harran advising topic](NextDiscussion/harran-advising-pilot/README.md) and its linked [research](NextResearch/HARRAN-ADVISING-SOURCES.md), [draft](NextArticle/HARRAN-ADVISING-PILOT.md), [preliminary analysis](NextRoadmap/HARRAN-ADVISING-INPUT.md) and [project candidate](NextProject/HARRAN-ADVISING-CANDIDATE.md). Add a second existing topic to test discovery. This is not a claim of use by the university or measured benefit.
2. Observe contributors finding the topic from Home, opening the underlying source, and explaining why 17 → 60 minutes documents planned provision but does not establish improved student access. Record task completion, time and confusion points without claiming pilot results in advance.
3. Validate narrow layout, keyboard navigation and visible focus, EN/TR/DE/AR labels, RTL, and inaccessible records omitted from results and links. A user should be able to reach the evidence and return to the same topic without losing context.
4. Add editing only after the navigation test and review of institutional permissions, audit, concurrent edits, data ownership and rollback. Do not pick a forum engine or move existing records to validate this screen.

**Out of scope now:** NextDesign implementation, live rollout, repository migration, new backend, and writes to Next Article, Next Project or Next Roadmap.
