# CMS NINO ARANGIO

## Infrastructure
Use a dedicated Supabase project, never reuse the Koleeg, Elaria or Alerya database without explicit approval. Store server credentials only in Vercel server environment variables. No public admin registration. Invite the owner and authorize via a server-managed admin role. Enable RLS and explicit grants; verify anonymous denial before deploying.

## Data model
- events: title, slug, start/end timestamps with timezone, visibility, publication status, venue, address, description, media reference.
- availability: local calendar date, status, internal note; public projection excludes notes.
- booking_requests: contact fields, requested date, consent, status, timestamps; admin access only. Pending requests do not reserve dates; confirmation must check availability atomically.
- content_entries: stable section/field keys, locale (fr/it/en), draft and published values, revision metadata. Public API returns published fields only.
- media: storage object path, alt text, attribution, dimensions, type. Public images in dedicated storage bucket; restrict writes to administrators.
- audit log: administrator, operation, entity, timestamp. Never expose private event details in public HTML, hydration, metadata or API.

## UI
Admin: dashboard, events, availability, requests, pages, media, mixes, translations, SEO and settings. Page editor: structured editable fields, image picker/upload, draft/preview/publish and restore. Preserve current typography, responsive layout and colors. Public agenda and booking calendar must read the same authoritative data. Keep current static content as migration seed, not as concurrent source once activated.

## Acceptance checks
Anonymous requests cannot write or access private booking details; expired session denied; admin can publish/revert content; uploads validate size and MIME; public pages reflect publication; private event only exposes occupied day; overnight ends before 06:00 do not block next day; concurrent confirmation of same date cannot both succeed; verify mobile and desktop, SEO metadata, contact email delivery, build and PageSpeed.

## Status
Specification only. Dedicated database, credentials, admin account and CMS UI are not configured yet.
