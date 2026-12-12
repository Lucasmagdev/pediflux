-- PediFlux · fim do teste grátis (12/12/2026)
-- Conta nova sem compra não ganha mais 7 dias liberados: a assinatura nasce com o teste já
-- encerrado (somente leitura) até a pessoa assinar. A linha continua existindo porque o
-- billing_apply só atualiza a assinatura quando a compra chega pelo webhook.
-- Clínicas que já estavam em teste mantêm o prazo que tinham.
create or replace function public.create_clinic(p_name text, p_slug text, p_doctor_name text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_clinic uuid;
  v_short text;
  v_email text;
  pur public.purchases%rowtype;
begin
  if v_uid is null then
    raise exception 'Faça login para continuar' using errcode = '42501';
  end if;
  if exists (select 1 from public.clinic_members where user_id = v_uid) then
    raise exception 'Esta conta já possui uma clínica' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.clinics where slug = lower(p_slug)) then
    raise exception 'Este endereço já está em uso, escolha outro' using errcode = '23505';
  end if;

  v_short := split_part(trim(p_doctor_name), ' ', 1) || ' ' ||
             coalesce(nullif(split_part(trim(p_doctor_name), ' ', 2), ''), '');

  insert into public.clinics (name, slug, doctor_name, doctor_short)
  values (trim(p_name), lower(trim(p_slug)), trim(p_doctor_name), trim(v_short))
  returning id into v_clinic;

  insert into public.clinic_members (clinic_id, user_id, role) values (v_clinic, v_uid, 'owner');

  select lower(email) into v_email from auth.users where id = v_uid;
  select * into pur from public.purchases
  where lower(email) = v_email and status in ('authorized', 'paused')
  order by updated_at desc limit 1;

  if found then
    insert into public.subscriptions
      (clinic_id, plan, status, provider, provider_subscription, current_period_end)
    values (
      v_clinic, pur.tier,
      case pur.status when 'authorized' then 'active'::public.subscription_status
                      else 'past_due'::public.subscription_status end,
      'mercadopago', pur.provider_subscription, pur.next_payment_at
    );
  else
    insert into public.subscriptions (clinic_id, plan, status, trial_ends_at, provider)
    values (v_clinic, 'pro', 'trial', now() - interval '1 second', 'manual');
  end if;

  return v_clinic;
end;
$$;
