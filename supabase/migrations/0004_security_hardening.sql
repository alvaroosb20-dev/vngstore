-- Endurecimiento según el asesor de seguridad de Supabase
alter function public.set_updated_at() set search_path = public;

-- Funciones de trigger: nadie debe poder llamarlas por la API
revoke all on function public.refresh_product_rating() from public, anon, authenticated;
revoke all on function public.set_updated_at() from public, anon, authenticated;

-- is_admin() se mantiene ejecutable: la usan las políticas RLS y solo informa
-- de si el propio usuario que la llama es administrador.
