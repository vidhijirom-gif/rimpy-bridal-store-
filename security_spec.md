# Security Specification — Rimpy Bridal Store

## 1. Data Invariants
1. **Strict PII Isolation**: Documents in `/appointments/{appointmentId}` hold `customer_name` and `phone_number`. Unauthenticated visitors and non-admin signed-in users may NEVER `get`, `list`, `update`, or `delete` appointments.
2. **Duplicate Slot Prevention Without PII**: Each booking creates an atomic `writeBatch` writing `/appointments/{appointmentId}` AND `/booked_slots/{slotKey}`. Both documents cross-verify each other via `existsAfter()`. `/booked_slots/{slotKey}` exposes zero PII (`appointment_date`, `time_slot`, `is_booked`, `booking_ref`, `created_at`).
3. **Immutable Status Entry**: Public `create` on `/appointments/{appointmentId}` MUST set `booking_status == 'pending'`, and `created_at == request.time`.
4. **Admin Authorization Integrity**: Admin access requires `request.auth != null && request.auth.token.email_verified == true` AND either the bootstrapped verified owner email (`vidhirom104@gmail.com`) or an active document in `/admin_users/{request.auth.uid}`.
5. **Safe Gallery Media URLs**: `/gallery/{galleryId}.image_url` MUST start with `https://` or `/assets/aistudio/`, blocking `javascript:` and `data:` schemes.
6. **Strict Schema Enforcement**: Every write helper enforces exact keys (`hasAll` + `hasOnly`), type checks, and string length bounds.
7. **Temporal Integrity**: `created_at` is set to `request.time` and immutable on updates; `updated_at` matches `request.time`.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Fail with PERMISSION_DENIED)
1. **Shadow field on appointment create**: Extra key `isAdmin: true` in `/appointments/{id}`.
2. **Status shortcutting on appointment create**: Customer submitting `booking_status: "accepted"`.
3. **Orphaned appointment without slot lock**: Creating `/appointments/{id}` without matching `/booked_slots/{slotKey}` in same batch.
4. **Orphaned slot lock without appointment**: Creating `/booked_slots/{slotKey}` without matching `/appointments/{booking_ref}` in same batch.
5. **Double-booking an existing slot**: Creating `/booked_slots/{slotKey}` when document already exists.
6. **Unauthenticated PII read**: Public `list` or `get` on `/appointments`.
7. **Email spoof attack**: Request with `email == 'vidhirom104@gmail.com'` and `email_verified == false`.
8. **XSS URL in gallery**: Creating `/gallery/{id}` with `image_url: "javascript:alert(1)"`.
9. **Oversized ID poisoning**: Writing `/appointments/` with 200-character document ID.
10. **Self-assigned admin escalation**: Non-owner signed-in user creating `/admin_users/{uid}` with `role: "owner"`.
11. **Non-admin gallery deletion**: Signed-in customer attempting `delete` on `/gallery/{id}`.
12. **Mutating `created_at` on appointment update**: Changing `created_at` to a forged timestamp during admin update.
