# Rayeen Rishta Milan — Firebase setup (Hindi)

## Added portal pages
- `register.html`: member signup with compressed photo stored in Firestore.
- `login.html`: email/password login and admin/member routing.
- `member.html`: private own-profile view and approved match cards.
- `admin.html`: admin review, approve, pending, delete.
- `firebase-config.js`: Firebase web config.
- `firestore.rules`: privacy rules.

## IMPORTANT: apply Firestore Rules before collecting real member data
Firebase Console → Firestore Database → Rules. Replace the rules with the full contents of `firestore.rules`, then Publish.

## Enable Email/Password
Firebase Console → Authentication → Sign-in method → Email/Password → Enable.

## Bootstrap the first admin (manual, secure)
1. Open the website's `register.html` and create your own account using an email you control.
2. Firebase Console → Authentication → Users. Copy that account's UID.
3. Firestore Database → Data → Start collection / Add collection: `admins`.
4. Document ID must be exactly your copied UID. Add field `role` (string) = `admin`.
5. Sign out, then log in via `login.html`. It should open `admin.html`.
Do not give admin access to other accounts. The app cannot create admin records itself.

## Photo storage without Firebase Storage
The portal compresses a selected photo to JPEG and stores the data URL in Firestore. It is capped around 280 KB per photo. This avoids Firebase Storage/Blaze setup, but consumes Firestore document storage and read quota. Keep photos small and monitor Firebase usage. This is suitable for a small pilot; if membership grows, move photos to a properly secured image-storage service.

## Privacy design
- Full `profiles/{uid}` documents (phone, email, about, photo) can be read only by that member and admins.
- `publicProfiles/{uid}` contains only limited approved fields and photo. Authenticated members can read approved cards.
- Never add phone, email, full address, or private details to `publicProfiles`.
- `admins/{uid}` documents must be created manually in Firebase Console; client users cannot write them.
- Interest requests can be read by sender, recipient, or admin.

## Match scoring note
The initial client-side score is a simple preference match based on desired gender, age range and preferred city. It is a starter heuristic, not an AI compatibility score. Improve it only after deciding which profile fields members consent to share.

## GitHub Pages note
If this repository is published with GitHub Pages, enable ES modules by serving over HTTPS (GitHub Pages already does). Open `/register.html` and `/login.html`.
