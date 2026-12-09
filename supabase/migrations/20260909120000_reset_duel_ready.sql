-- "Pronto" non deve sopravvivere a un nuovo ingresso in stanza.
--
-- Bug reale (test dal vivo, stanza C9WW5Y): un giocatore premeva Pronto, poi
-- ricaricava/cambiava finestra; il flag ready=true restava nel database, cosi'
-- quando l'altro premeva a sua volta Pronto il countdown partiva mentre il
-- primo stava ancora rientrando (e vedeva "avversario disconnesso" per le
-- prime domande).
--
-- Il client chiama questa funzione a ogni connessione alla stanza: finche' la
-- partita e' ancora in lobby ('waiting') azzera il Pronto del chiamante.
-- Una partita gia' in countdown/playing/finished non viene toccata.
-- Idempotente (create or replace).
create or replace function public.reset_duel_ready(p_code text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.duel_players p
    set ready = false
    from public.duel_matches m
    where p.match_code = p_code
      and p.user_id = auth.uid()
      and p.ready = true
      and m.code = p.match_code
      and m.status = 'waiting';
end;
$$;

revoke execute on function public.reset_duel_ready(text) from public;
grant execute on function public.reset_duel_ready(text) to authenticated;
