# V0.7.69 — Release candidate

- Scope: unified Cine, 190 historical records, dynamic catalog, individual preferences and family planning.
- Baseline: bb16a0175671138097770b9220f8f910e152a5ac.
- CI: 49441856577 passed Chromium desktop/mobile, catalog and simulated preferences. External requests blocked in browser tests; actual Firebase permission tests, external media and visual inspection of screenshots remain pending.
- Firebase rules published by director on 2026-12-14, reported by director; not independently verified.
- No technical promotion of research evidence. No changes to Panorámica or Photo Spots files.
- Release candidate is not production certification. Rollback: retain main baseline and reverse release changes if needed; do not delete user preferences or hotel data.
- Acceptance: verify real Google sessions on both accounts, save different choices for same scene, reload, compare family view, verify hotels unchanged and sign-out clears preferences.

## Live acceptance — 2026-12-14

- Director confirmed public V0.7.69 accessibility.
- Director confirmed all six individual live Firebase checks: Google login, cinema access, preference write, reload, selection persistence, personal count in family panel.
- Status: individual acceptance passed by director report; independent two-account acceptance pending.
- Production general regression audit passed: https://github.com/charlie23Rcmi/europa2026/actions/runs/49444685292.
- Next: second account, different choices for the same scene, shared counts and session isolation. No claim of independent live verification by coordinator.
