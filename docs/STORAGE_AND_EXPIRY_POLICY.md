# LoveLink temporary gift storage policy

## Decision
A created gift remains available for **7 days from its creation timestamp**. The expiry is fixed and is not extended by opening, viewing, or refreshing the gift.

## What is retained during the 7-day window
- Gift text and configuration.
- Uploaded photos.
- Uploaded voice recordings.
- Password-protection configuration and the server-side password verifier, when enabled.

## Expiry behavior
- At expiry, the recipient link stops serving the gift and displays a clear "انتهت صلاحية الهدية" message.
- A scheduled server-side cleanup job deletes the gift record and all associated uploaded media.
- Opening or leaving the gift does not trigger deletion. This preserves the ability to revisit the link during the validity window.
- The success page must show the exact expiry date and time before the user copies or shares the link.
- The creation flow must explain the seven-day retention period before final confirmation.

## Storage and privacy requirements
- Store media in object/file storage, not in the application database as large blobs.
- Store only media metadata and storage keys in the database.
- Enforce expiry on the server when reading a gift; do not rely only on a browser timer.
- Cleanup must be idempotent and retry failed deletions.
- Delete all media objects associated with a gift when its record expires.
- Never store a plaintext password. Store a secure password hash and verify it server-side.
- Do not claim deletion is immediate if the storage provider uses delayed backups or lifecycle cleanup; disclose the actual backup-retention behavior once a provider is selected.

## Product copy (Arabic)
"رابط هديتك صالح لمدة 7 أيام من وقت إنشائه. بعد انتهاء المدة، سيتم حذف محتوى الهدية والصور والتسجيلات تلقائيًا، ولن يكون الرابط متاحًا للمشاهدة."

The success screen should also show:
"تنتهي صلاحية الهدية: [التاريخ والوقت]"

## Implementation note
This is a product/storage requirement, not yet an active deletion system. It becomes enforceable only after a backend, persistent database, media storage, and scheduled cleanup worker are implemented and tested.
