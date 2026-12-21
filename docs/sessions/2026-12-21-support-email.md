# support-email: handoff (2026-12-21)

**Goal:** every app's support/privacy page points to support.nelsonapps@gmail.com with the 90-day line; then bring up the Ticket Watcher and test the whole report pipeline.

## Shipped
- nelsonthegr8.github.io `feat/support-email` 64bb5e4: BamBud, Idle Trader, Pop Street support + privacy pages (email, 90-day line, Dec 19 2026 dates). Fast-forwarded into main, live.
- flipside-site 70fb0e2 and pocketed-legal 998781b: merged to main, live.
- snugglebook-ios `support-email` 8ce3b64 (site/ only): pushed, NOT merged, so not live.
- ticket-watcher main = cee43c5:
  - IP changed to 192.168.1.223.
  - Retention now counts 90 days from arrival.
  - Flood hold: 20 an hour from all senders (FLOOD_PER_HOUR).
  - scripts/gmail/purge-old-mail.gs: trashes mail after 60 days, so it's gone by day 90.
  - 48 tests pass. Image pushed to ghcr.io as :latest, :1.0.0 and :cee43c5 (private).
- Proxmox container 192.168.1.223: watcher running, healthy. Gmail app password and API token in /opt/ticket-watcher/.env. Apps Script installed in the support account.
- Live test: 8 apps' reports were routed and categorised correctly. The live rate limit quarantined the rude ones. The flood simulation is in the scratchpad (gone after reboot).
- Findings were sent to each app's session:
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
1. Nelson, in the container:
   - `gh auth token | docker login ghcr.io -u nelsonthegr8 --password-stdin`
   - `git checkout main && git pull && docker compose pull && docker compose up -d`
   - Then `docker logout ghcr.io` and `gh auth logout`.
   - The saved ghcr login is refused ("denied"); gh's token has read:packages.
   - Afterwards: `curl http://192.168.1.223:8085/health` with the bearer API_TOKEN.
2. Flip Side's report from the Duo never reached Gmail (no mail since Dec 19 in any folder). Nelson to check the Duo's Outbox and Sent, resend, then confirm a ticket with log.txt.
3. Nelson's yes or no in the app chats: Pocketd submit, Flip Side build 11, BamBud new build, Crease Pilot commit.
4. Watcher: apps.py still says babypeek-ios (GitHub redirects). Fix in the next update.
5. Merge snugglebook-ios `support-email` when that app goes live.
6. Scribblitz: set supportPage, model names and refusal wording (sent, no reply).

## Decisions
- Report-by-email adds no App Privacy change.
- A copied report (no Mail) counts toward the in-app limits, and refusal text must not claim "we have it".
- Model names come from Xcode's device_traits.db. Snugglebook's table is the reference.
- Gmail: trash after 60 days (DAYS in the script), Trash empties 30 days later. Watcher raw text 90 days from arrival.
- Flood hold over spam screening: the cost is that the same text from many senders is held, not merged.
- Pocketd dropped google_fonts rather than bundling Inter (the app always showed the system font).

## Gotchas
- Xcode 27 has no Simulator.app (DeviceHub can't be clicked by computer use). Use XCUITest or Flutter integration tests.
- Simulator pasteboards sync with the Mac clipboard. Match the subject when capturing, and don't run them in parallel blindly.
- zsh: `$I:latest` is read as the `:l` modifier. Write `${I}:latest`.
- The watcher's IMAP checks drop on and off (EOF, timeouts, DNS). They recover on their own, and mail is picked up later.
- MFMailComposeViewController "sent" only means queued, not delivered.
- The container's TicketWatcher repo was on fix/retention-flood. Don't run `docker compose pull` there without re-login (see next step 1).

## Workers
- No aw workers. Subagents wrote throwaway XCUITest/Flutter tests in scratch worktrees; all were removed, and nothing was merged.
