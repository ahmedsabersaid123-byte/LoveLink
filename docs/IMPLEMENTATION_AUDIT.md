# LoveLink — Implementation Audit

## Current repository state
The original Stitch exports are preserved under the numbered folders. They are design/source references, not an integrated application.

## What the source already contains
- Arabic RTL visual system, responsive Tailwind-based layouts, Alexandria and IBM Plex Sans Arabic typography.
- Shared home, template-selection, and customization concepts.
- Four distinct recipient themes: Royal, Dreamy, Memories, and Minimal.
- Rich customization UI for cards, photos, text sections, custom buttons, journey entries, love reasons, and voice recording/upload.
- Preview interactions including password-gate demo, scroll reveals, photo lightbox, music/voice controls, flip cards, and final-message reveal.

## Integration issues found
1. Navigation in the exported HTML points to Stitch-era filenames and folders (for example `Homepage.html`, `../template-selection/TemplateSelection.html`, and `../creation-steps/CreationSteps.html`). Those are not the repository's actual numbered paths, so navigation must be replaced by application routes.
2. The prototype stores the draft in browser `localStorage` under `lovelink_gift_state`. This is useful for a local prototype but cannot create a shareable gift available on another device.
3. The final-preview and template-preview files contain demo data and demo-only unlock behavior. They must be separated from real user-created gift data.
4. Uploaded photos and voice recordings need persistent file storage; object URLs or local browser state are not sufficient for share links.
5. Optional sections must be omitted from the recipient experience when not supplied or enabled.
6. A real password gate must validate on the server. A client-side-only password check is not secure.
7. The source uses Tailwind's CDN build and external Google Fonts. Production should use a pinned build pipeline and provide sensible font fallbacks.

## Product flow to preserve
1. Home → template selection.
2. Template preview is read-only and must not select the template.
3. Choosing a template opens one shared, long customization page.
4. Draft data remains intact when previewing or changing the template.
5. Final preview renders the actual draft, not sample/demo content.
6. Confirming creation produces a persistent share URL and a success page.
7. Recipient sees a template-specific welcome/password gate, then a template-specific scrollytelling gift.
8. All four templates have the same capabilities but distinct visual composition and motion.

## Suggested implementation phases
- Phase 1: Establish the application shell, routing, shared design tokens, and typed gift schema.
- Phase 2: Port the home and template-selection screens, including independent preview and choose actions.
- Phase 3: Port customization controls and reliable draft persistence, including reorder/edit/delete and media previews.
- Phase 4: Build the real final preview from the same schema and implement conditional section rendering.
- Phase 5: Add backend persistence, media uploads, share IDs, and server-side password verification.
- Phase 6: Test the complete flow on mobile and desktop, including empty/partial gifts and all four themes.

## Non-negotiable behavior
- Do not make account registration mandatory for creating a gift.
- Do not show empty or disabled sections to the recipient.
- Do not lose draft data when previewing or switching templates.
- Do not treat the Stitch demo password or demo content as production data.
- Do not claim that a share link or password protection works until backend persistence and verification are implemented.
