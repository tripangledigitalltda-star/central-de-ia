-- Central de IA Trip Angle · controle de acesso (Supabase)
-- Rode uma vez no SQL Editor do projeto Supabase. Não tem nenhum e-mail aqui:
-- os administradores entram por um arquivo à parte, que fica fora do repositório.
--
-- Depois deste arquivo, rode crm.sql (lista de membros e troca de senha pelo admin).
-- Cadastro no estilo do Swipe de Ofertas e do Radar: "Confirm email" desligado, então a conta
-- nasce na hora no plano grátis. Como o e-mail não é confirmado, crie a conta de cada
-- administrador logo depois de colocar o e-mail dele em admins (o e-mail fica ocupado).

-- Quem administra o painel (marca quem tem acesso completo)
create table if not exists public.admins (
  email text primary key check (email = lower(email))
);

-- Quem tem acesso completo ao sistema e por quê
create table if not exists public.acessos (
  email         text primary key check (email = lower(email)),
  origem        text not null default 'assinatura'
                check (origem in ('mensal', 'quadrimestral', 'anual', 'central-de-mercado', 'trm-private-club', 'mentoria', 'cortesia', 'assinatura')),
  valido_ate    date,             -- vazio = sem data de fim
  observacao    text,
  liberado_por  text,
  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

alter table public.admins  enable row level security;
alter table public.acessos enable row level security;

-- e-mail da sessão atual, sempre em minúsculas
create or replace function public.email_atual() returns text
language sql stable as $$ select lower(coalesce(auth.jwt() ->> 'email', '')) $$;

create or replace function public.eh_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where email = public.email_atual());
$$;

-- acesso completo: admin ou e-mail liberado dentro da validade
create or replace function public.tem_acesso_completo() returns boolean
language sql stable security definer set search_path = public as $$
  select public.eh_admin() or exists (
    select 1 from public.acessos
    where email = public.email_atual()
      and (valido_ate is null or valido_ate >= current_date)
  );
$$;

-- aluno vê só o próprio acesso; admin vê e gerencia todos
drop policy if exists "ver o proprio acesso" on public.acessos;
create policy "ver o proprio acesso" on public.acessos
  for select using (email = public.email_atual() or public.eh_admin());

drop policy if exists "admin gerencia acessos" on public.acessos;
create policy "admin gerencia acessos" on public.acessos
  for all using (public.eh_admin()) with check (public.eh_admin());

drop policy if exists "admin ve admins" on public.admins;
create policy "admin ve admins" on public.admins
  for select using (public.eh_admin());
-- (a lista de admins só muda pelo SQL Editor, nunca pelo site)

-- permissões explícitas (o projeto não libera tabelas novas na API sozinho)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.acessos to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.email_atual(), public.eh_admin(), public.tem_acesso_completo() to authenticated;
revoke all on public.acessos, public.admins from anon;

-- registra quem liberou e quando mudou
create or replace function public.marcar_alteracao() returns trigger
language plpgsql as $$
begin
  new.email := lower(new.email);
  new.atualizado_em := now();
  if new.liberado_por is null then new.liberado_por := public.email_atual(); end if;
  return new;
end $$;

drop trigger if exists acessos_alteracao on public.acessos;
create trigger acessos_alteracao before insert or update on public.acessos
  for each row execute function public.marcar_alteracao();

-- Conteúdo do acesso completo: bucket privado "conteudo".
-- Só lê quem tem acesso completo; só admin envia ou apaga.
insert into storage.buckets (id, name, public) values ('conteudo', 'conteudo', false)
on conflict (id) do nothing;

drop policy if exists "ler conteudo completo" on storage.objects;
create policy "ler conteudo completo" on storage.objects
  for select using (bucket_id = 'conteudo' and public.tem_acesso_completo());

drop policy if exists "admin envia conteudo" on storage.objects;
create policy "admin envia conteudo" on storage.objects
  for all using (bucket_id = 'conteudo' and public.eh_admin())
  with check (bucket_id = 'conteudo' and public.eh_admin());
