-- PediFlux · novos preços (11/12/2026)
-- Mensal: Essencial 47 · Plus 97 · Pro 197. Anual = 10× o mensal (2 meses de desconto).
-- Os planos do Mercado Pago (mp_plan_id) são atualizados para os mesmos valores; o checkout
-- cobra o que está no Mercado Pago, então os dois precisam ficar iguais.
update public.billing_plans set amount = 47.00 where code = 'essencial_month';
update public.billing_plans set amount = 470.00 where code = 'essencial_year';
update public.billing_plans set amount = 97.00 where code = 'plus_month';
update public.billing_plans set amount = 970.00 where code = 'plus_year';
update public.billing_plans set amount = 197.00 where code = 'pro_month';
update public.billing_plans set amount = 1970.00 where code = 'pro_year';
