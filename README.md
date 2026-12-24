# METAMORFOSIS · 0.2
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
- Existing bank: 679 exercises; authored examples only. References in the Grammar tab are for consultation, not copied exercises. For corpus imports track item ID, author, license, URL, changes, and use only materials with reuse/adaptation rights. Maintain stable identifiers.
- Do not store users' progress or tokens in the repository. Student progress stays in their browser.
