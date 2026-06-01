# Supabase Local Config

This directory is for local Supabase connection references used during development.

## Do not commit secrets

The following file patterns are intentionally ignored by Git:

- `supabase/*.env`
- `supabase/*config*.json`

Keep real project credentials in local files or environment variables only.

## Recommended setup

Use environment variables for runtime configuration:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Schema and setup scripts live in:

- [supabase-production-schema.sql](../scripts/supabase-production-schema.sql)
- [supabase_cloud_sync_schema.sql](../scripts/supabase_cloud_sync_schema.sql)
