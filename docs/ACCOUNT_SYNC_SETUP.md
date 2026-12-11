# Associate account sync — phase 1, disabled by default

Base PR #16 1fcace1. No operation change. Supabase is a proposed backend, not an existing linked project. Client uses email OTP for invited users only (create_user:false), memory-only access/refresh tokens, no passwords or auth tokens in localStorage, explicit sync, conflict prompt, per-account local cache separate from guest sss-academy-v1. Refresh requires OTP again. Sign-out clears clean cache; dirty cache remains for same account login, not encrypted or a shared-device security boundary. Do not use shared device for sensitive records. Guest copy is explicit and replaces active account record; original remains. Only one whole-record revision snapshot, not automatic field merge, not real-time sync. Explicit backup before replacement. No automatic upload on sign-in.

## Deployment prerequisites (PM approval required)
1. Create a dedicated Supabase project (choose region/data retention after privacy review). Never reuse main site backend without separate approval.
2. Review and apply migration in SQL editor / CLI. Test anonymous denial, two distinct users, direct table denial, CAS race, payload size, cascade and data deletion. No live database was available during development.
3. Configure invite-only email auth, invite users administratively, set appropriate OTP templates using {{ .Token }} (Magic Link / Confirm signup as appropriate), SMTP, rate limits and CAPTCHA or equivalent abuse mitigation before public use. Confirm email delivery and exact OTP request shape.
4. Set cloud-config.js enabled:true only on a QA branch with project URL and sb_publishable_ key. Never commit service_role, sb_secret, DB password, tokens or real user data.
5. Validate actual phone/PC same user, second account isolation, guest restoration, logout, offline dirty cache, refresh, conflict, stale writes, backup, deletion/privacy and consent. Account deletion UI and retention policy not implemented; administrative deletion only during closed QA with documented procedure. Public rollout blocked until privacy notice, account deletion workflow, real auth/RLS tests, PM approval.
6. No change to main, DNS or existing academy storage. SW v14 caches only frontend files; external auth requests not intercepted.

Docs: https://supabase.com/docs/guides/auth/auth-email-passwordless ; https://supabase.com/docs/guides/database/functions ; https://supabase.com/docs/guides/database/postgres/row-level-security ; https://supabase.com/docs/guides/getting-started/api-keys .
