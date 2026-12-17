Two refinements: clarify that the route is optional, and surface the existing module-purpose summary beside its title in both views. These follow the local English analysis and frozen R14/R17 evidence about reversible views and conditional handoffs. No layout, records, URLs, examples, permissions, or decision logic change.

Canonical files remain untouched. No network or deployment was used.

```diff
--- a/working-design/r18-workspaces/index.html
+++ b/working-design/r18-workspaces/index.html
@@ -26,1 +26,1 @@
- <section class="scope" aria-labelledby="scope-label"><div><h2 id="scope-label">From problem to outcome</h2><p>You can get human support without opening a project. Develop software only when needed.</p></div><ol id="route" class="route" aria-label="Cross-module process"></ol></section>
+ <section class="scope" aria-labelledby="scope-label"><div><h2 id="scope-label">From problem to outcome</h2><p>Explore possible steps, not a required sequence. NextVoice records needs and feedback; NextSupport helps with app problems; NextProject drafts project proposals. Human support does not require a project. Develop software only when needed.</p></div><ol id="route" class="route" aria-label="Cross-module process"></ol></section>
--- a/working-design/r18-workspaces/workspace.js
+++ b/working-design/r18-workspaces/workspace.js
@@ -173,1 +173,1 @@
-    description.append(el('div','view-summary',viewSummary),el('div','eyebrow',groups[m.family]||'Workspace'),el('h2',null,d.title),boundary);
+    description.append(el('div','view-summary',viewSummary),el('div','eyebrow',groups[m.family]||'Workspace'),el('h2',null,d.title),el('p','analysis-summary',analysisCopy.summaries[m.name]),boundary);
```

Verified read-only: 66 unique module records; all 66 have existing English summaries.

Reproducible behavior checks after applying to a disposable copy:

- Select any module, then toggle Simple/Detailed: its purpose summary appears below the title in both; case, revision, owners, permission, and appeal remain identical.
- Follow route links and use browser Back: selected modules and navigation behave as before.
- Exercise Voice, Support, and Project using “Fill in an example”: each retains its distinct text, result, and review limits.
- At mobile width, confirm the expanded route explanation wraps; keyboard through navigation, view buttons, and preview dialogs.

Browser behavior and patch application were not executed.
