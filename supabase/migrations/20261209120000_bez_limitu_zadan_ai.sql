-- Bez limitu godzinowego zadań łącznika (#475; „usuń limit, użytkownik sam odpowiada za swoje API”): rysowanie
-- obrazów i kadrów idzie kluczem Gemini użytkownika i jego pieniędzmi – pilnuje tego miesięczny limit złotówek
-- z ustawień konta, nie liczba zadań na godzinę. Zostaje kolejka (najwyżej 5 zadań czeka naraz – otwarta aplikacja
-- robi je po kolei). Eksporty (PDF, PNG) mają dalej 30 na godzinę, ale liczą się tylko eksporty – zadania AI
-- nie zabierają już miejsca eksportom.

create or replace function public.ai_zlec_zadanie(p_klucz text, p_rodzaj text, p_ustawienia jsonb default '{}')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  d jsonb := public.ai_sprawdz_klucz(p_klucz, true);
  b jsonb;
  v_konto uuid;
  v_z public.zlecenia_eksportu;
begin
  if d ? 'blad' then return d; end if;
  v_konto := (d->>'owner_id')::uuid;
  if coalesce(p_rodzaj, '') not in ('link', 'obraz', 'kadry', 'dymki', 'biblioteka') then
    return jsonb_build_object('blad', 'Rodzaj zadania: link, obraz, kadry, dymki albo biblioteka.');
  end if;
  -- Przełączniki klucza (20261118230000_zakresy_kluczy_ai.sql): obrazy i kadry – „obrazy”, link – „eksport”; dymki to zwykłe elementy.
  if p_rodzaj not in ('dymki', 'biblioteka') then
    b := public.ai_zakres_brak(p_klucz, case p_rodzaj when 'link' then 'eksport' else 'obrazy' end);
    if b is not null then return b; end if;
  end if;
  if p_ustawienia is not null and jsonb_typeof(p_ustawienia) <> 'object' then
    return jsonb_build_object('blad', 'Ustawienia zadania to obiekt JSON.');
  end if;
  if pg_column_size(coalesce(p_ustawienia, '{}'::jsonb)) > 4000 then
    return jsonb_build_object('blad', 'Za długie ustawienia zadania.');
  end if;
  if (select count(*) from public.zlecenia_eksportu z where z.wlasciciel = v_konto and z.stan in ('czeka', 'w_toku') and z.wygasa > now()) >= 5 then
    return jsonb_build_object('blad', 'W kolejce czeka już 5 zadań – poczekaj, aż aplikacja je zrobi (narzędzie stan_eksportu).');
  end if;
  insert into public.zlecenia_eksportu (wlasciciel, projekt_id, rodzaj, ustawienia, podpis)
    values (v_konto, (d->>'projekt_id')::uuid, p_rodzaj, coalesce(p_ustawienia, '{}'::jsonb), left(coalesce(nullif(btrim(d->>'opis'), ''), 'AI'), 120))
    returning * into v_z;
  return public._eksport_json(v_z);
end;
$$;
revoke all on function public.ai_zlec_zadanie(text, text, jsonb) from public;
grant execute on function public.ai_zlec_zadanie(text, text, jsonb) to anon, authenticated;

-- Eksport przez łącznik (wywoływany z ai_zlec_eksport po sprawdzeniu zakresu klucza): 30 na godzinę – tylko pliki.
create or replace function public.ai_zlec_eksport_bez_zakresu(p_klucz text, p_rodzaj text, p_ustawienia jsonb default '{}')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  d jsonb := public.ai_sprawdz_klucz(p_klucz, false);
  v_konto uuid;
  v_z public.zlecenia_eksportu;
begin
  if d ? 'blad' then return d; end if;
  v_konto := (d->>'owner_id')::uuid;
  if coalesce(p_rodzaj, '') not in ('pdf', 'png') then
    return jsonb_build_object('blad', 'Rodzaj pliku: pdf albo png.');
  end if;
  if p_ustawienia is not null and jsonb_typeof(p_ustawienia) <> 'object' then
    return jsonb_build_object('blad', 'Ustawienia eksportu to obiekt JSON.');
  end if;
  if pg_column_size(coalesce(p_ustawienia, '{}'::jsonb)) > 4000 then
    return jsonb_build_object('blad', 'Za długie ustawienia eksportu.');
  end if;
  if (select count(*) from public.zlecenia_eksportu z where z.wlasciciel = v_konto and z.stan in ('czeka', 'w_toku') and z.wygasa > now()) >= 5 then
    return jsonb_build_object('blad', 'W kolejce czeka już 5 eksportów – poczekaj, aż aplikacja je zrobi (narzędzie stan_eksportu).');
  end if;
  if (select count(*) from public.zlecenia_eksportu z where z.wlasciciel = v_konto and z.rodzaj in ('pdf', 'png') and z.utworzono > now() - interval '1 hour') >= 30 then
    return jsonb_build_object('blad', 'Za dużo eksportów w ciągu godziny – spróbuj później.');
  end if;
  insert into public.zlecenia_eksportu (wlasciciel, projekt_id, rodzaj, ustawienia, podpis)
    values (v_konto, (d->>'projekt_id')::uuid, p_rodzaj, coalesce(p_ustawienia, '{}'::jsonb), left(coalesce(nullif(btrim(d->>'opis'), ''), 'AI'), 120))
    returning * into v_z;
  return public._eksport_json(v_z);
end;
$$;
revoke all on function public.ai_zlec_eksport_bez_zakresu(text, text, jsonb) from public, anon, authenticated;
