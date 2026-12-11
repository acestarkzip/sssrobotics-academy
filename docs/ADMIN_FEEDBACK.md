# Academy feedback email setup

The GitHub Pages frontend stays static. The optional Cloudflare Worker in `backend/feedback` validates feedback, rate limits requests, and sends plain-text email through Resend. The public frontend is disabled until a valid HTTPS endpoint is configured. No credentials or administrator recipient are embedded in the frontend.

Deployment (requires the owner's Cloudflare and Resend access):
1. Verify a sending domain in Resend and create a send-only API key. Confirm that email quotas and billing limits are appropriate. Do not change unrelated DNS records.
2. In `backend/feedback`, authenticate Wrangler and check that the rate-limit namespace IDs are unique within this account.
3. Set Worker secrets using `wrangler secret put RESEND_API_KEY`, `wrangler secret put FEEDBACK_FROM` (verified sender), and `wrangler secret put FEEDBACK_TO` (administrator's designated Gmail address). Never commit secret values.
4. Deploy with Wrangler. Configure the returned HTTPS endpoint ending in /feedback as `feedbackEndpoint` in `cloud-config.js`. Do not enable the unrelated account-sync service until separately configured.
5. Submit a real test from the academy origin and confirm the administrator actually receives it. Check rejected origins, invalid input, duplicate retries, rate limits, failure states, mobile layout and settings back navigation. Do not claim delivered merely because the email provider accepted a request.
6. Update the privacy notice for feedback (purpose, optional reply email, external processor, retention/deletion policy). Do not log request bodies or keys. Consider a CAPTCHA/WAF before wider release; Worker rate limits are approximate and per location.

References: https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/ and https://resend.com/docs/api-reference/emails/send-email .
