# Cloud gift API

This directory keeps the Edge Function source code in the repository.

## Functions

- `dynamic-api`
  - `POST` JSON: `{ "template": "royal", "content": {} }` creates a gift and returns its `slug`.
  - `GET ?slug=...` reads a gift by its slug.
  - `PATCH` JSON: `{ "slug": "...", "content": {} }` replaces the gift content.
- `upload-gift-media`
  - `POST multipart/form-data` with `slug` and `file`.
  - Stores the file in the private `gift-media` bucket and returns its storage `path`.

Both functions use the server-side `SUPABASE_SERVICE_ROLE_KEY`. Never put that key in frontend code, Vite environment variables, Git, or a public URL.

## Required Supabase setup

1. Keep the `gift-media` bucket private.
2. Set the `SUPABASE_SERVICE_ROLE_KEY` Edge Function secret.
3. Deploy the two functions from their matching directories.
4. Keep the `gifts` table RLS enabled and grant the service role the required table permissions.

## Important status

These functions are an API foundation, not a finished public launch. The current API has no creator authentication, rate limiting, quota enforcement, or recipient authorization. The upload endpoint also trusts the browser-provided MIME type and does not inspect file signatures. Do not publish the service as production-ready until these controls and a private-media delivery mechanism (short-lived signed URLs) are implemented.

The frontend has not yet been switched to these endpoints. The existing Stitch pages still rely on local storage / IndexedDB, so this commit alone does not make gifts available on another device.
