# support-email: handoff (2026-12-21)

**Goal:** every app's support/privacy page points to support.nelsonapps@gmail.com with the 90-day line; then bring up the Ticket Watcher and test the whole report pipeline.

## Shipped
- nelsonthegr8.github.io `feat/support-email` 64bb5e4: BamBud, Idle Trader, Pop Street support + privacy pages (email, 90-day line, Dec 19 2026 dates). Fast-forwarded into main, live.
- flipside-site 70fb0e2 and pocketed-legal 998781b: merged to main, live.
- snugglebook-ios `support-email` 8ce3b64 (site/ only): pushed, NOT merged, so not live.
- ticket-watcher main = 9729ccb (Dec 22: merged tickets collect repeats, aw 830139e shows +N for them; cacfb26 reads info blocks Gmail joined onto a few lines; Snugglebook repo renamed). Before that, cee43c5:
  - IP changed to 192.168.1.223.
  - Retention now counts 90 days from arrival.
  - Flood hold: 20 an hour from all senders (FLOOD_PER_HOUR).
  - scripts/gmail/purge-old-mail.gs: trashes mail after 60 days, so it's gone by day 90.
  - 48 tests pass. Image pushed to ghcr.io as :latest, :1.0.0 and :cee43c5 (private).
- Proxmox container 192.168.1.223: on main 49eda52, running the ghcr image (sha256:2b846addc8c8), healthy; gh and ghcr logged out. Gmail app password and API token in /opt/ticket-watcher/.env. Apps Script installed in the support account.
- Live test: 8 apps' reports were routed and categorised correctly. The live rate limit quarantined the rude ones. The flood simulation is in the scratchpad (gone after reboot).
- Findings were sent to each app's session (status as of Dec 21; Nelson now follows them up in each app's chat):
  - Snugglebook: fixed and pushed (27a591e).
  - Flip Side: fixed, local, build 11.
  - BamBud: fixed, local (2d09499).
  - Crease Pilot: fixed, uncommitted.
  - Pocketd: 1.1.1 in progress (b11d32a), fixes a false crash prompt in live 1.1.0.
  - Idle Trader: model names done (3c12e55); limits to be recopied from Pocketd.
  - Scribblitz: no reply yet.
  - Pop Street: no findings.
- Spec fix: report-format.md now lists Snugglebook's repo as snugglebook-ios.

## Not done / next
1. Nelson: deploy watcher 9729ccb (merged tickets collect repeats) with the usual container steps; aw side is merged and installed (830139e).
2. Merge snugglebook-ios `support-email` when that app goes live.
3. Updating the container later: log in to gh and ghcr, pull, `docker compose pull && up -d`, then log out of both.
4. App follow-ups are Nelson's, in each app's chat:
   - Flip Side Duo resend: the Dec 21 report never reached Gmail.
   - Approvals: Pocketd submit, Flip Side build 11, BamBud build, Crease Pilot commit.
   - Scribblitz hasn't replied.

## Decisions
- Gmail filter "app info please keep this" -> never Spam (Nelson adds it). Desk cards + gh issues live in aw (feat/ticket-desk, merged).
- The watcher/support session doesn't relay to app sessions (Nelson, Dec 21): he handles each app in its own chat.
- Report-by-email adds no App Privacy change.
- A copied report (no Mail) counts toward the in-app limits, and refusal text must not claim "we have it".
- Model names come from Xcode's device_traits.db. Snugglebook's table is the reference.
- Gmail: trash after 60 days (DAYS in the script), Trash empties 30 days later. Watcher raw text 90 days from arrival.
- Flood hold over spam screening: the cost is that the same text from many senders is held, not merged.
- Pocketd dropped google_fonts rather than bundling Inter (the app always showed the system font).

## Gotchas
- A fresh `gh auth login` has no read:packages: `gh auth refresh -h github.com -s read:packages` before docker login.
- Xcode 27 has no Simulator.app (DeviceHub can't be clicked by computer use). Use XCUITest or Flutter integration tests.
- Simulator pasteboards sync with the Mac clipboard. Match the subject when capturing, and don't run them in parallel blindly.
- zsh: `$I:latest` is read as the `:l` modifier. Write `${I}:latest`.
- The watcher's IMAP checks drop on and off (EOF, timeouts, DNS). They recover on their own, and mail is picked up later.
- MFMailComposeViewController "sent" only means queued, not delivered.
- The container's old saved ghcr login was refused ("denied"); `gh auth token | docker login ghcr.io ...` fixed it.

## Workers
- No aw workers. Subagents wrote throwaway XCUITest/Flutter tests in scratch worktrees; all were removed, and nothing was merged.
