-- Match client normalization when whitespace precedes trailing sentence punctuation.
create or replace function public.fixture_normalize(p_text text) returns text language sql immutable set search_path='' as $$
 select btrim(regexp_replace(regexp_replace(trim(lower(normalize(p_text,NFC))), '[[:space:]]+', ' ', 'g'), '[.!?]+$', ''))
$$;
