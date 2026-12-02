-- =============================================================
-- Einen Nutzer zum Admin machen.
-- Vorher den Nutzer unter Authentication → Users anlegen,
-- dann hier die E-Mail eintragen und im SQL Editor ausführen.
-- =============================================================

update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
where email = 'HIER-DIE-ADMIN-EMAIL@example.de';
