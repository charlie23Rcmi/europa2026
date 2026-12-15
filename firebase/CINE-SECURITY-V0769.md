# V0.7.69 — Firebase Realtime Database security integration

The file cine-preferences.rules.fragment.json is ONLY a subtree to merge into the existing rules.rules object. It is not a complete Firebase rules document and must never replace the existing rules.

Before deployment, inspect the live rules and preserve the hotels subtree and every unrelated rule. A permissive ancestor .read or .write cannot be revoked by a descendant rule; reject deployment until ancestor grants are reviewed and narrowed without breaking hotel access. Both approved Google accounts must have verified email claims. The family read permission intentionally allows both approved accounts to read the other member's cinema decisions, never to write them. Do not grant access to arbitrary authenticated users. No public root read/write grants. Back up the live rules before changing them.

Acceptance matrix (not yet executed):
- Guest: read and write cinema denied.
- Unapproved Google account: read and write cinema denied.
- Approved account A and B: read family allowed, read own allowed.
- A writes own valid choice: allowed; B writes own valid choice: allowed.
- A writes B, B writes A: denied.
- Invalid choice, malformed ID, extra property, non-server timestamp, deletion: denied.
- Parent or root write of cinema data: denied.
- Hotel read/write for both approved accounts: unchanged.
- Sign-out: personal and family data cleared from UI.
- Reload and second device: confirmed choice restored.
- Lost connection: no success message for unacknowledged writes.

Live rules were not available through the repository connector. No deployment or security certification has occurred. Review the actual rules in Firebase Console > Realtime Database > Rules before merging. The email allowlist is an existing authorized pair; do not expose private preferences in GitHub.