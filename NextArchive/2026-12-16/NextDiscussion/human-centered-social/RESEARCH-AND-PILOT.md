# Human-Centered Social: research and pilot design

Proposed question: if NextAgora invites open social discussion of a specific idea, does it discover previously missed needs and objections that improve the proposal? This is a read-only research design; no account has been connected and no social post has been published or collected.

## Candidate collection routes

| Channel | Official support | Limits |
| --- | --- | --- |
| [X Search Posts](https://docs.x.com/x-api/posts/search/introduction) | Search posts through X API v2 by hashtag or other supported query operators. Recent Search covers seven days. | Check authorized access, applicable charges, coverage and current [developer terms](https://developer.x.com/en/developer-terms/agreement-and-policy) before a live connection. A hashtag misses responses that omit it; treat replies to the project post separately where API access permits. |
| [Instagram Hashtag Search](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/hashtag-search) | Can return eligible public media for a hashtag with supported account and access. | Meta documents a rolling limit of 30 unique hashtags per seven days per eligible Business or Creator account. It is not comprehensive access to comments, Stories or private content; test real permissions separately. |
| [Mastodon hashtag timelines](https://docs.joinmastodon.org/methods/timelines/#tag) | An instance can return public statuses tagged with a specified hashtag. | Federation, instance visibility and access rules affect coverage; one instance is not the entire network. |

Use the same review process across channels, not the same collection assumptions. Start with manual links and one specific question and tag (for example #NextAgora). Only then test a read-only, approved connector with a fixed window, budget and stop condition. Offer accessible direct submission as an alternative. Never scrape around access restrictions.

## How to evaluate participation

1. Record the question, original proposal revision, channel, window, search query and visible coverage gaps. Use synthetic examples first to test duplicates, conflicting statements and edited or deleted posts.
2. Distinguish issue, suggestion, supporting observation, counterexample and disagreement. AI may cluster and propose summaries; reviewers check them against accessible originals and record uncertainty. Use the minimum permitted data and follow each service's edit, deletion and redistribution requirements. Keep unpublished intake access limited and avoid publishing identities or identifiable text without permission.
3. Show what changed in the proposal and what did not, why, and which groups were missing. Compare against the original revision and direct Agora input. Measure novel issues, verified misreadings and omitted dissent, time to review, and changes adopted or declined. Likes and hashtags do not estimate public support or causal benefit.
