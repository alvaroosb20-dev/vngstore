-- Código de bienvenida (5 %) que recibe cada suscriptor de la newsletter
alter table public.newsletter_subscribers add column if not exists welcome_code text;
