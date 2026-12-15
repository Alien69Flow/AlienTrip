/*
# Create community chat table

1. New Tables
- `community_chat`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) — display name chosen by the visitor
  - `content` (text, not null) — chat message body
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `community_chat`.
- The app has no sign-in flow, so policies target `anon, authenticated`.
- Anyone can read the shared community room (public by design).
- Anyone can send a message (INSERT with WITH CHECK true) — the UI caps
  length at 500 characters and strips whitespace.
- UPDATE/DELETE intentionally not granted: messages are immutable.

3. Notes
- Realtime UI subscribes to Postgres changes on this table via supabase-js.
*/

CREATE TABLE IF NOT EXISTS community_chat (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE community_chat ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON community_chat TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can read community chat" ON community_chat;
CREATE POLICY "Anyone can read community chat" ON community_chat
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can post to community chat" ON community_chat;
CREATE POLICY "Anyone can post to community chat" ON community_chat
  FOR INSERT TO anon, authenticated WITH CHECK (true);
