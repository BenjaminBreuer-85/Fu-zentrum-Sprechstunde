-- Eigene Textbausteine je Nutzer (Fuss-Track Clinic, Werkzeug „Meine Textbausteine“).
-- Konzept: konzept-eigene-textbausteine.md (12.12.2026). Muster wie implantatpreise.
-- Ausführen im Supabase SQL Editor (New query → einfügen → Run). Erwartete Meldung:
-- „Success. No rows returned“. Mehrfaches Ausführen ist unschädlich.

create table if not exists public.nutzer_textbausteine (
  user_id        uuid        not null references auth.users(id) on delete cascade,
  schluessel     text        not null,                         -- z. B. 'chevron' (Ersatz) oder 'eigen_1702...' (Zusatz)
  art            text        not null default 'ersatz' check (art in ('ersatz','zusatz')),
  sektion        text,                                         -- nur bei art = 'zusatz': Sektion des OP-Berichts
  titel          text,                                         -- nur bei art = 'zusatz': Chip-Beschriftung
  text           text        not null check (char_length(text) between 1 and 6000),
  original_stand text,                                         -- Wert aus optexte.json T_STAND beim Speichern (nur 'ersatz')
  aktualisiert   timestamptz not null default now(),
  primary key (user_id, schluessel)
);

alter table public.nutzer_textbausteine enable row level security;

drop policy if exists "nur eigene Bausteine" on public.nutzer_textbausteine;
create policy "nur eigene Bausteine" on public.nutzer_textbausteine
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Kontrolle (eigene Query):
-- select tablename, rowsecurity from pg_tables where schemaname = 'public' and tablename = 'nutzer_textbausteine';
-- Erwartet: eine Zeile, rowsecurity = true.
