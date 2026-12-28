# Build status

- [x] Preserve the original Stitch exports.
- [x] Audit the exported navigation, draft persistence, preview behavior, and media handling.
- [x] Decide and document a fixed seven-day gift lifetime.
- [x] Create the initial Vite + React + TypeScript application shell.
- [x] Implement the first responsive home screen and four-template selection screen.
- [ ] Port the original detailed template previews.
- [ ] Implement the full shared customization form and draft schema.
- [ ] Render final previews from the actual draft.
- [ ] Add backend storage, share links, secure password verification, and scheduled expiry cleanup.
- [ ] Test all flows on Android and desktop.

The seven-day expiry policy is documented in `docs/STORAGE_AND_EXPIRY_POLICY.md`. The current frontend is a starting shell; it does not yet create real shareable gifts or delete remote files.

- [x] Connect the Stitch success screen to the current prototype flow.
- [x] Remove the fake public share URL from the success screen; clearly explain that cross-device sharing requires backend storage and server-side password checks.
- [ ] Implement real backend storage, public share IDs, secure password verification, and seven-day automatic expiry cleanup.
