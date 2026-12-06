# NextAgora language standard

English is the default, canonical and fallback language. Use English for folder names, file base names, stable topic IDs and slugs, and default navigation labels and headings. Preserve established module paths and existing links. For new topics use a short, stable English slug such as `measuring-human-contribution`. Do not create separate folders for translations.

| Language | Topic entry file | Role |
| --- | --- | --- |
| English | `README.md` | Canonical source and default |
| Turkish | `README.tr.md` | Translation |
| German | `README.de.md` | Translation |
| Arabic | `README.ar.md` | Translation |

Keep the four files side by side; each links to the other versions. Translate descriptions, headings and discussion summaries without translating paths or IDs. Readers may contribute in any supported language; link translated summaries to the same topic and retain the original contribution. Update or flag stale translations when the English source changes; if a translation is not available yet, link to English rather than creating an independent record. Existing additional languages may remain.

Before merging a new topic, check the English source, the three translations, the language links and the matching topic status. For future rendered views support right-to-left reading for Arabic without mirroring GitHub paths.