# METAMORFOSIS · 0.6.3
Independent Spanish grammar training application. The site has no runtime dependencies.

## First setup
1. Place the contents of this release at the root of Demonlooks4u/metamorfosis, including hidden .github directory.
2. In GitHub Settings → Pages → Build and deployment → Source select GitHub Actions.
3. Commit to main using an authorized Codex environment. Check Actions. Subsequent commits to main trigger validation and deployment.
4. Production URL: https://demonlooks4u.github.io/metamorfosis/
5. If the task can only open a PR, merge it into main after checks. No file uploads are necessary after bootstrap.

## Change rules
- Preserve the localStorage key metamorfosis.verbos.v1 and existing exercise IDs.
- Edit index.html as a single canonical artifact; never create index (1).html or delete live index.html.
- The source file has version metadata in the head and footer. Increment it for each approved release.
- Run node tests/validate.cjs before committing. Browser tests: npm install --no-save --ignore-scripts playwright@1.51.1; npx playwright install --with-deps chromium webkit; node tests/mobile.cjs.
- Do not publish if tests fail. Review workflow logs and verify the live version.
- Existing bank: 1500 exercises; authored examples only. References in the Grammar tab are for consultation, not copied exercises. For corpus imports track item ID, author, license, URL, changes, and use only materials with reuse/adaptation rights. Maintain stable identifiers.
- Do not store users' progress or tokens in the repository. Student progress stays in their browser.

## Release 0.3
The bank preserves all 679 original IDs. It adds 225 plural drills and 32 C1 tasks. CEFR labels are indicative. Mixed exams and intensive sessions rotate between available task types. Adaptive sessions weight skills and constructions, with higher priority for errors and review after 1, 3, 7 and 14 days. These are selection weights, not scheduled reminders.

Exams are self-assessments. Results stay in the local session until completion. Answer keys ship in the static page. Unfinished 0.2 exams retain history already recorded by 0.2. Revealing the solution gives zero points. Skips count against the total grade but are excluded from attempted accuracy. Both enter review. Export progress before clearing browser data.

## Release 0.4
All 936 previous cards are retained. The 32 new situations each have a typed task and an interpretation task. Each construction has 125 tasks. Grammar comparisons are ungraded. The ten-question shortcut uses all levels. Dashboard periods use local calendar days. With at least three attempts for a construction, the recommendation selects the lowest share of unaided successes, counting omissions. The full-history activity chart shows the latest 30 days. Review uses the latest result per ID, with up to 20 due cards per session. A hint, omission or mistake resets the interval. Nothing is sent to an analytics server.

## Release 0.5
All 1000 previous items keep their IDs. The 100 new contexts each support five tasks (selection, interpretation, completion, conditional transformation and imperfect subjunctive). Their shared case ID helps separate variants during practice.

The optional diagnostic samples four skills for each construction, using the existing exam controls. It is an informal learning guide, not a standardized placement test. A completed diagnostic creates a local route ordered by raw score. Each six-item block uses distinct new contexts and emphasizes missed skills. Five unaided correct responses pass a block. Starting a new diagnostic preserves the current route until the new test is completed. JSON exports include the route.

## Release 0.6
Serve the root over HTTPS or localhost. The manifest, worker and icons use relative paths for GitHub Pages. The entire bank is embedded in index.html. The worker stores only the app shell and static assets, with network-first navigation and cached fallback. Bump the worker release and HTML version together. No user answers are stored in the Cache API. Browser storage may be cleared or isolated between the installed app and a tab. Export progress first and import a copy if needed. Links to external readings require a network connection.

Run node tests/language.cjs for editorial regression checks, then node tests/offline.cjs with Playwright for offline recovery. The language tests check all cards structurally and 1092 morphology keys against fixed paradigms. They do not determine the acceptability of every possible Spanish interpretation. Skill bars use all attempts including skips. The accuracy above the chart excludes skips.

## 0.6.1 maintenance
This patch preserves all 1500 IDs, primary answers and the v1 storage key. Scores already recorded are historical and are not recalculated when an alternative is added. An unreadable progress record blocks automatic local writes until a valid import. Export the current session before leaving if a storage warning appears.

Before release, run node tests/validate.cjs and node tests/language.cjs, then node tests/mobile.cjs and node tests/offline.cjs with the Playwright version in the workflow. Verify the served HTML, worker and manifest after Pages deployment. For rollback, restore the tracked files from e991a1f in a new commit, run the same checks and publish via main. Do not clear site data. Reopen online after deployment to activate the restored worker. External references require connectivity.

## 0.6.2 interface
The main action starts ten mixed questions or resumes the unfinished session. Personalizar práctica exposes the original controls. Menú contains navigation, the learning path and installation help. A+ toggles larger text and remembers the preference locally. Tildes y ñ opens the on-screen accent keys. No exercise or scoring changes.

## 0.6.3 progressive practice
Empezar práctica starts a ten-question set. Personalizar práctica retains the 1500 original IDs and CEFR filters. The new es-ES track uses 48 authored situations in four formats and 12 two-gap texts (204 additional task IDs, 60 distinct contexts). Multiple choice starts with one tense, then contrasts two. Typed answers begin with the infinitive visible, then use context alone. The final step scores both gaps together and identifies the missed gap. The text is grouped under the first target verb in analytics. Accepted answers are curated, not exhaustive.

At the end of each set the last ten unassisted attempts since the previous assessment determine the step. Skips without help count as misses. 9–10 advance, 7–8 maintain, 5–6 reinforce weaker verbs and 0–4 move back one step within bounds. Hints exclude an attempt from placement. Viewing the solution also scores zero. Review sessions do not affect placement. Progress is optional in v1 saves, so earlier sessions can resume.

The vocabulary check flags selected regional terms for editorial review. It does not certify every utterance. The exercises are original examples. Reopen online to update the offline cache. To roll back, restore 21d003b in a new commit after exporting progress. The previous version cannot read new question IDs.
