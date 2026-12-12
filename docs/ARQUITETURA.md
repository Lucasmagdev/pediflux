# Arquitetura do PediFlux

Sistema **de prateleira**: um único código e um único banco atendem todas as clínicas.
Nenhum cliente recebe customização — o que muda entre eles é só o **plano** e as
**configurações da própria clínica** (nome, horários, mensagens, link).

```
Navegador (PWA: médico, mãe, link público)
   │  chave publicável (pública) — a segurança está no banco
   ▼
Supabase
 ├─ Auth ........ login do médico (e-mail + senha / link mágico)
 ├─ Postgres .... tabelas com RLS por clinic_id + RPCs públicas
 ├─ Storage ..... bucket privado "exams" (pasta por clínica)
 └─ Edge Functions (próximo passo)
      ├─ billing-webhook ... Monetizze/Hotmart → ativa/cancela assinatura
      └─ portal-file ....... URL assinada de exame para o portal da mãe
Netlify ......... hospeda o front (build estático + função SSR)
```

## Multi-tenant

- `clinics` é o cliente. `clinic_members` liga usuários do Auth à clínica (papéis
  `owner`, `doctor`, `secretary`). v1 = uma clínica por conta.
- Toda tabela de dados tem `clinic_id`, e as chaves estrangeiras são compostas
  `(clinic_id, id)`: é impossível um registro apontar para dado de outra clínica.
- `subscriptions` guarda plano e status. Só o servidor escreve nela.

## Tabelas

| Tabela             | O que guarda                                      | Exclusão       |
| ------------------ | ------------------------------------------------- | -------------- |
| `families`         | responsável + telefone (irmãos compartilham)      | não            |
| `patients`         | criança, nascimento, alergias, próximo retorno    | não            |
| `consultations`    | prontuário + sinais vitais + `shared_with_family` | não            |
| `measurements`     | peso, altura, PC por data (curva de crescimento)  | não            |
| `appointments`     | agenda                                            | sim            |
| `time_blocks`      | bloqueios de horário                              | sim            |
| `booking_requests` | pedidos do link público                           | só muda status |
| `exam_files`       | metadados do arquivo no Storage                   | sim            |
| `portal_links`     | token do portal da família (1 ativo por família)  | revoga         |

Prontuário não se exclui (guarda legal de 20 anos — CFM). Cancelou a assinatura,
a clínica continua **lendo** tudo, só não grava; nada é apagado.

## Regras de acesso (RLS)

| Quem                                                              | Pode                                       |
| ----------------------------------------------------------------- | ------------------------------------------ |
| Membro da clínica                                                 | ler tudo da própria clínica                |
| Membro + assinatura em dia (`trial` válido, `active`, `past_due`) | criar/editar                               |
| Outra clínica                                                     | nada (testado)                             |
| Anônimo                                                           | nenhuma tabela; só as RPCs públicas abaixo |

## Planos (fonte única: `private.plan_allows` e `private.plan_storage_bytes`)

| Recurso                            | Essencial | Plus  | Pro    |
| ---------------------------------- | --------- | ----- | ------ |
| Agenda, prontuário, curvas, exames | ✔         | ✔     | ✔      |
| Portal da família                  | —         | ✔     | ✔      |
| Relatórios                         | —         | ✔     | ✔      |
| Modelos de prontuário próprios     | —         | —     | ✔      |
| Armazenamento                      | 5 GB      | 20 GB | 100 GB |

Sem teste grátis (desde 12/12/2026): o cadastro cria a assinatura já encerrada, em somente leitura, até a compra. Clínicas antigas em teste mantêm o prazo.

## RPCs

| Função                              | Quem chama             | Faz                                                  |
| ----------------------------------- | ---------------------- | ---------------------------------------------------- |
| `create_clinic(nome, slug, médico)` | médico logado (1ª vez) | cria clínica + dono + trial                          |
| `public_booking_info(slug)`         | anônimo                | dados públicos + horários ocupados (sem nomes)       |
| `create_booking_request(...)`       | anônimo                | valida expediente, conflito e anti-spam; cria pedido |
| `portal_snapshot(token)`            | anônimo com token      | tudo que a família pode ver (só o compartilhado)     |
| `portal_exam_path(token, exame)`    | só servidor            | caminho do arquivo para URL assinada                 |

## Cobrança (Mercado Pago · Assinaturas)

Aplicação **PediFlux** no Mercado Pago (id 1490964653264128), solução _Assinaturas_.

```
/planos (lê billing_plans) → link do plano (preapproval_plan) → cliente paga no MP
   → webhook "Planos e assinaturas" → Edge Function mp-webhook
   → valida x-signature (HMAC) → consulta GET /preapproval/{id} → billing_apply()
   → purchases + subscriptions (plano, status, próximo vencimento)
```

- **Vínculo compra ↔ clínica = e-mail.** Comprou antes de criar a conta: `create_clinic`
  já cria a clínica com o plano pago (sem trial). Comprou depois: `billing_apply` atualiza.
- **Estados:** `authorized` → active · `paused` → past_due (ainda grava) · `cancelled` →
  canceled (somente leitura, nada é apagado).
- **Catálogo:** `billing_plans` (6 planos: Essencial/Plus/Pro × mensal/anual) com `mp_plan_id`
  e `checkout_url`. Trocar preço = criar novo plano no MP e atualizar a linha.
- **Segredos** (Supabase → Edge Functions → Secrets): `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`.
  Nunca no repositório nem no front.
- **Modo atual: PRODUÇÃO (desde 21/11/2026).** `MP_ACCESS_TOKEN` = credencial de produção da conta
  real; webhook cadastrado no _Modo de produção_ (evento "Planos e assinaturas") apontando para
  `…/functions/v1/mp-webhook` — o campo de URL do painel já prefixa `https://`, digitar sem ele.
  Os 6 planos foram recriados com o token de produção (`billing_plans` com os novos `mp_plan_id`
  e `checkout_url`). Assinatura secreta do webhook: campo único no painel (mesmo `MP_WEBHOOK_SECRET`).
- `back_url` dos planos aponta para `https://pediflux.com/obrigado` (atualizado em 21/11/2026
  via PUT /preapproval_plan/{id}). Ao recriar planos com o token de produção, usar o mesmo valor.

## Ambientes

| Ambiente        | Projeto                | Região                                                      |
| --------------- | ---------------------- | ----------------------------------------------------------- |
| Desenvolvimento | `fopzgyrzsnkujajtydhj` | us-east-2 (EUA)                                             |
| Produção        | a criar                | **sa-east-1 (São Paulo)** — dados de saúde perto do cliente |

As migrations em `supabase/migrations/` recriam tudo em qualquer projeto novo.
Variáveis do front: ver `.env.example` (configurar também no Netlify).

## Próximos passos

0. ~~Domínio final~~ feito: `pediflux.com` (DNS na GoDaddy → Netlify, HTTPS Let's Encrypt;
   `www` redireciona). Supabase Auth: Site URL `https://pediflux.com`, Redirect URLs
   `https://pediflux.com/**`, `https://www.pediflux.com/**`, `https://pediflux.netlify.app/**`.
   E-mails do Auth: SMTP próprio via integração Resend ↔ Supabase (domínio `pediflux.com` verificado
   no Resend, região sa-east-1; DKIM `resend._domainkey` + CNAMEs `rsend`/`send` na GoDaddy).
   Remetente `nao-responda@pediflux.com`. Modelos de e-mail em português no painel do Supabase.
1. Trocar a camada mock (`src/data/store.ts`) por Supabase, mantendo as mesmas telas.
2. Login real + tela de primeiro acesso (`create_clinic`).
3. Edge Functions `billing-webhook` e `portal-file`.
4. Projeto de produção em São Paulo + backups (plano Pro do Supabase).
