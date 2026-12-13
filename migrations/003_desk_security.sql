alter table users add column if not exists role text not null default 'member';

update users set role = 'admin' where id = 'user-brooks';

update artist_settings set
  contact_phone = '260-993-2536',
  instagram_handle = 'alrightpierce',
  sender_name = 'Pierce Baczynski',
  sender_role = '',
  contact_email = ''
where id = 1;

delete from outlets where id = 'us-26';

update outlets
set template_notes = 'Radio pitch template. Download link only (no WeTransfer); WAV master, tagged, plus cover art and one-sheet.'
where id = 'ov-01';

update outlets
set template_notes = 'Radio pitch template. A download link or WeTransfer is OK; offer a quick recorded station ID.'
where id = 'ov-07';

update outlets
set template_notes = 'Email a download link to the WAV master plus liner notes. Digital preferred. Reviewed as time permits; no individual replies, airplay not guaranteed. Strong fit for the solo folk-blues sound.'
where id = 'us-01';

update outlets
set template_notes = 'Paid playlist pitching to vetted curators; pick a budget and see reach before paying. No guarantees. Optional once free outlets are exhausted.'
where id = 'us-31';

alter table users enable row level security;
alter table sessions enable row level security;
alter table outlets enable row level security;
alter table artist_settings enable row level security;
alter table login_attempts enable row level security;

revoke all on table users from public;
revoke all on table sessions from public;
revoke all on table outlets from public;
revoke all on table artist_settings from public;
revoke all on table login_attempts from public;

do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    revoke all on table users from anon;
    revoke all on table sessions from anon;
    revoke all on table outlets from anon;
    revoke all on table artist_settings from anon;
    revoke all on table login_attempts from anon;
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    revoke all on table users from authenticated;
    revoke all on table sessions from authenticated;
    revoke all on table outlets from authenticated;
    revoke all on table artist_settings from authenticated;
    revoke all on table login_attempts from authenticated;
  end if;
end $$;
