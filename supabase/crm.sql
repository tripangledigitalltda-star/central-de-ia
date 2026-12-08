-- Central de IA Trip Angle · CRM de membros (Supabase)
-- Rode no SQL Editor DEPOIS de schema.sql. Não tem nenhum e-mail aqui.
--
-- Mesma lógica do Swipe de Ofertas e do Radar Trip Angle:
--   * quem cria conta entra na hora no plano grátis (Authentication > Sign In / Providers >
--     Email > "Confirm email" DESLIGADO, porque o projeto não envia e-mail);
--   * o acesso completo é liberado pelos administradores no painel (tabela acessos);
--   * quem esquece a senha pede uma nova ao administrador, que troca pelo painel.
-- Como o e-mail não é confirmado, crie a conta de cada administrador logo depois de
-- colocar o e-mail dele na tabela admins: o e-mail fica ocupado e ninguém mais cria.

-- Todos os membros com conta, com o plano de cada um (só administradores veem)
create or replace function public.listar_membros()
returns table (email text, nome text, criado_em timestamptz, ultimo_acesso timestamptz,
               admin boolean, origem text, valido_ate date, completo boolean)
language sql stable security definer set search_path = public as $$
  select lower(u.email)::text,
         coalesce(nullif(u.raw_user_meta_data ->> 'nome', ''), nullif(u.raw_user_meta_data ->> 'full_name', ''), nullif(u.raw_user_meta_data ->> 'name', ''), '')::text,
         u.created_at, u.last_sign_in_at,
         exists (select 1 from public.admins ad where ad.email = lower(u.email)),
         ac.origem, ac.valido_ate,
         (ac.email is not null and (ac.valido_ate is null or ac.valido_ate >= current_date))
  from auth.users u
  left join public.acessos ac on ac.email = lower(u.email)
  where public.eh_admin() and u.email is not null and u.deleted_at is null
  order by u.created_at desc;
$$;

-- Nova senha para um membro (só administradores; nunca a de outro administrador)
create or replace function public.admin_definir_senha(alvo text, nova_senha text)
returns boolean
language plpgsql volatile security definer set search_path = public, extensions as $$
declare
  quem text := lower(trim(coalesce(alvo, '')));
  n int;
begin
  if not public.eh_admin() then
    raise exception 'Só administradores podem trocar senhas.' using errcode = '42501';
  end if;
  if length(coalesce(nova_senha, '')) < 8 then
    raise exception 'A senha precisa ter pelo menos 8 caracteres.' using errcode = '22023';
  end if;
  if quem <> public.email_atual() and exists (select 1 from public.admins ad where ad.email = quem) then
    raise exception 'A senha de outro administrador só muda pelo painel do Supabase.' using errcode = '42501';
  end if;
  update auth.users
     set encrypted_password = extensions.crypt(nova_senha, extensions.gen_salt('bf')),
         updated_at = now()
   where lower(email) = quem and deleted_at is null;
  get diagnostics n = row_count;
  return n > 0;
end $$;

revoke all on function public.listar_membros() from public, anon;
revoke all on function public.admin_definir_senha(text, text) from public, anon;
grant execute on function public.listar_membros() to authenticated;
grant execute on function public.admin_definir_senha(text, text) to authenticated;
