# Security Specification & Red-Team Audit

## 1. Data Invariants
1. **Single Admin Authority**: Only `niloynandi1243@gmail.com` with `email_verified == true` may mutate `site_content`, `media`, or `private_profile`, or read/manage `contact_messages`.
2. **PII Isolation**: `private_profile/{docId}` (date of birth, village address, parents' names) and `contact_messages/{messageId}` are strictly unreadable by unauthenticated visitors or non-admin signed-in users.
3. **Media Size & Format Cap**: Every document in `media/{mediaId}` must be a valid image data URL (`jpeg`, `png`, `webp`) with `sizeBytes <= 716800` (700 KB) and `dataUrl.size() <= 720000`.
4. **Public Contact Submission Integrity**: Visitors may create a `contact_messages` doc without signing in, provided `status == "unread"`, `createdAt == request.time`, valid email format, and strict key allowlist.
5. **Path Variable & Payload Hygiene**: All document IDs match `^[a-zA-Z0-9_\\-]+$` (`<= 128` chars), and all writes enforce `hasAll` + `hasOnly` or `affectedKeys().hasOnly()`.

## 2. Adversarial Payloads Tested ("Dirty Dozen")
1. Unauthenticated write to `site_content/main` -> `PERMISSION_DENIED`
2. Signed-in non-admin visitor write to `site_content/main` -> `PERMISSION_DENIED`
3. Spoofed admin email with `email_verified: false` write to `site_content/main` -> `PERMISSION_DENIED`
4. Unauthenticated read of `private_profile/details` -> `PERMISSION_DENIED`
5. Signed-in non-admin read of `private_profile/details` -> `PERMISSION_DENIED`
6. Unauthenticated `list` on `contact_messages` -> `PERMISSION_DENIED`
7. Signed-in non-admin `get` on `contact_messages/{id}` -> `PERMISSION_DENIED`
8. Visitor `create` on `contact_messages/{id}` with `status: "read"` -> `PERMISSION_DENIED`
9. Visitor `create` on `contact_messages/{id}` with shadow field `isAdmin: true` -> `PERMISSION_DENIED`
10. Visitor `create` on `contact_messages/{id}` with forged backdated `createdAt` -> `PERMISSION_DENIED`
11. Admin upload on `media/{id}` exceeding 700 KB (`sizeBytes: 900000`) -> `PERMISSION_DENIED`
12. Path ID poisoning (`media/../../etc/passwd` or 500-char ID) -> `PERMISSION_DENIED`
