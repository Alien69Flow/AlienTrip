/*
# Add avatar column to community chat

1. Modified Tables
- `community_chat`
  - `avatar` (text, not null, default '') — chosen emoji avatar shown
    next to each message. Empty string means the default rocket/guest icon.

2. Security
- No policy changes: existing RLS policies (public read, public insert)
  continue to apply. INSERT grant already covers all columns for
  anon + authenticated.

3. Notes
- Additive change only; no data is removed or altered.
*/

ALTER TABLE community_chat ADD COLUMN IF NOT EXISTS avatar text NOT NULL DEFAULT '';
