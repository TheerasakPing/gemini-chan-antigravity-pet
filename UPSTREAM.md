# Upstream strategy

This repository is our independently maintained fork of
[OrangeOrcaDraws/gemini-chan-antigravity-pet](https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet).

## Remotes

- origin: https://github.com/TheerasakPing/gemini-chan-antigravity-pet — our fork and release/install source.
- upstream: https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet — source project.

Never push to upstream and never open pull requests against upstream.

## Automatic synchronization

GitHub Actions workflow .github/workflows/sync-upstream.yml runs every 6 hours and can also be started manually from Actions.

1. Fetch upstream main and our fork main.
2. Create/update the dedicated automation/upstream-sync integration branch from our main.
3. Merge upstream changes into that branch; do not write directly to main.
4. Preserve our package.json and plugin.json product version values.
5. Run the repository test suite.
6. Push the integration branch and create/update one review PR targeting our main.
7. Require human review and an explicit merge. The workflow never merges into main automatically.

If Git reports conflicts, the workflow aborts the merge and leaves main untouched. It opens one issue listing the conflicting paths when Issues are enabled; otherwise it records the paths in the Actions run summary and emits a warning. Resolve conflicts on a separate branch, retain our Thai localization and account-isolated quota behavior, then rerun the workflow.

Enable GitHub Actions for this fork. The repository Actions setting and default GITHUB_TOKEN must allow read/write access to contents, pull requests, and issues. No PAT or upstream write permission is needed.

## Fork-owned behavior to verify in every sync

- Google Account fingerprinting and account-switch cache invalidation.
- Discarding in-flight quota responses after an account switch.
- Five-minute quota refresh and account detection cadence.
- Thai localization, translations, and UI behavior.
- Our README files, installer source, and release/version identity.

Upstream changes should be integrated without blindly accepting either side of a conflict. Keep upstream functionality while reapplying fork-specific behavior as an additive layer.

## Version policy

package.json, plugin.json, desktop/package.json, and desktop/package-lock.json must stay aligned. This sync deliberately adopts `2.0.0` to match the upstream v2.0.0 feature baseline. Future upstream version bumps do not silently change our product version; bump the fork deliberately when preparing a release.


## Current integration baseline

- Integrated upstream commit: `065e498` (2026-12-20).
- Fork version: `2.0.0`.
- Fork-only behavior retained: account fingerprint isolation, five-minute quota refresh, Thai localization, Windows validation and installer support, including Node 22-compatible skin-file, config-read, log-rotation and atomic-lock identity checks.

## Manual sync

Run the Sync upstream workflow from GitHub Actions. For a local review, use:

~~~sh
git fetch upstream main
git checkout -b review/upstream-sync origin/main
git merge --no-ff upstream/main
npm test
~~~

Push only to our fork and open a PR to our main after reviewing the diff. Never force-push main.
