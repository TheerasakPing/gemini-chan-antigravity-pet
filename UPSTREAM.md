# Upstream strategy

This repository is a Thai-localized fork of
[OrangeOrcaDraws/gemini-chan-antigravity-pet](https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet).

## Remotes

- `origin`: `TheerasakPing/gemini-chan-antigravity-pet` — our fork and installation source.
- `upstream`: `OrangeOrcaDraws/gemini-chan-antigravity-pet` — source project.

Never push to upstream and never open pull requests against upstream.

## Automatic synchronization

`.github/workflows/sync-upstream.yml` runs every hour at minute 17 UTC and can also be started manually from the Actions tab.

The workflow:
1. Fetches upstream `main`.
2. Merges upstream into our fork's `main` without force-pushing.
3. Pushes the merge only when Git can apply it cleanly.
4. If conflicts occur, aborts the merge without changing `main` and opens one issue in this fork listing the conflicting paths.

Enable GitHub Actions for this fork after creation. The workflow requires the repository Actions setting to allow GitHub Actions and the default `GITHUB_TOKEN` to have read/write access to contents and issues.

## Localization files to protect during sync

- `sidecars/gemini_chan/i18n-th.mjs`
- `sidecars/gemini_chan/quotes-th.json`
- `sidecars/gemini_chan/interactions.mjs`
- `sidecars/gemini_chan/i18n.mjs`
- `sidecars/gemini_chan/quotes.mjs`
- `desktop/adapters/antigravity.mjs`
- Thai UI font and layout rules in the relevant CSS files.

When upstream changes overlap these files, resolve conflicts by preserving upstream behavior and reapplying the Thai locale as a separate additive layer. Do not blindly accept either side.

## Update source

The in-app update checker reads the upstream project's stable GitHub Releases to detect new upstream versions. Installation commands and source checkout updates target this fork, not the upstream repository. Upstream source changes reach the fork through the scheduled sync workflow.

## Manual sync

```powershell
git fetch upstream
git checkout main
git merge upstream/main
git push origin main
```

If a conflict occurs, resolve it on a separate branch and run tests before merging into `main`.
