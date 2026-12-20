# Changelog

## v2.0.0 - 2026-12-20

- Synchronize the fork with upstream v2.0.0, including active-sidebar pose synchronization and current desktop/renderer improvements.
- Preserve Windows desktop host, taskbar, installer and validation support.
- Harden Windows Node 22.12 file identity checks for skin assets, config reads, log rotation and atomic lock cleanup using stable metadata and unique owner tokens, while retaining symlink and hard-link protections.
- Restore Thai UI, interaction and quote localization across the updated five-language interface.
- Restore account-isolated quota snapshots, discard in-flight quota results after account switches, and refresh quota every five minutes.
- Keep update checks on a separate fifteen-minute cadence and preserve the fork repository identity.

## v1.2.7 - 2026-12-18

- Align the fork, Antigravity plugin, and desktop application version metadata at `1.2.7`.
- Synchronize the desktop npm lockfile with the desktop package version.
- Update the plugin metadata regression assertion to enforce the released version.
- Preserve historical `1.0.5` release fixtures in update-check tests.
