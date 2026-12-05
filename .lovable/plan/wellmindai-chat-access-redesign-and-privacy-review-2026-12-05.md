# WellMindAI chat access, redesign and privacy review

## Product changes
- Make `/chat/yaro` and `/chat` available to signed-out visitors for one two-minute trial, starting when they first send a message; keep active paid subscriptions exempt.
- Enforce the limit in the existing AI request path, not only in the browser. At expiry, stop new messages and show a clear continuation offer using the existing ₹99/week Starter checkout; purchase still requires sign-in.
- Use a privacy-first first-party browser identifier plus account identity as the current assumption, with no IP collection. This is best-effort: clearing browser storage or changing devices can reset the guest signal.
- Rebuild the chat page as a responsive two-pane conversation view with Ava/Yaro selection on the left and the selected chat on the right. Keep the existing multilingual, crisis-safety and clinical disclaimer behavior.
- Use smart auto-scroll only while the visitor is already near the newest message; keep manual scrolling available.
- Disable automatic video/session recording and transcript persistence. Keep voice notes only when a user explicitly starts recording.

## Privacy and compliance review
- Map the current chat, voice/video, analytics, cookie, storage and database flows; stop new automatic conversation transcript writes without deleting existing records.
- Review India requirements with the distinction that DPDP is the personal-data privacy framework while DPIIT recognition is a startup eligibility program; use the user's answer to select the applicable scope.
- Review HIPAA applicability and technical gaps against official HHS guidance. Do not claim certification or compliance; HIPAA applicability and vendor agreements require confirmation outside the codebase.
- Remove unsupported “HIPAA-grade” or “end-to-end private” claims where the implementation cannot substantiate them.

## Selected security findings only
- After the product changes, address only the three currently listed findings: open INSERT on `audit_logs`, open INSERT on `partner_sessions`, and public SELECT on `medications`.
- Do not change anonymous partner reporting or medication catalog visibility until the pending choices are answered. Do not touch unrelated findings.

## Technical approach
- Add a minimal server-side trial-usage record containing a hash of the first-party browser identifier, optional authenticated user ID, and start time; do not store chat text, raw IP addresses or device fingerprints.
- Update the AI edge function to authorize signed-in paid users or enforce the two-minute trial for other chat requests; return the remaining time/expired state for the interface.
- Keep payment on the existing Razorpay flow and current Starter plan. Add small tests for the 120-second boundary and paid-user access.
- Update Tavus recording settings and remove automatic session/transcript writes while preserving user-started voice notes.
- Apply SQL only through the Supabase migration tool; if project approval blocks it, stop and report the blocker rather than creating migration files manually.

## Confirmed choices and remaining questions
- Confirmed: browser ID + account with no IP collection, smart auto-scroll, automatic recording off while user-started voice notes remain, and both DPDP privacy and DPIIT recognition review.
- Still pending: whether HIPAA applies to WellMindAI's actual data relationships, whether anonymous partner reporting should remain enabled, and whether medication browsing stays public.

Approve to proceed, or tell me what to change.
