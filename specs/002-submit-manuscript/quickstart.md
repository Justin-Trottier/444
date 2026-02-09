# Quickstart: Submit Manuscript

## Prerequisites

- Supabase project with Postgres and Storage enabled
- Supabase URL and anon key available

## Configure

1. Create a `supabase` Storage bucket for manuscript files.
2. Set environment values for the web app:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`

## Run (Local)

1. Open the submission page HTML in a modern browser.
2. Ensure the app can call Supabase REST and Storage endpoints.
3. Use the submission form to upload a valid file and confirm the success redirect.

## Validate

- Submit a valid PDF/Word/LaTeX source file under 7MB.
- Submit an invalid file type and confirm a validation error.
- Submit an oversized file and confirm a size error.
