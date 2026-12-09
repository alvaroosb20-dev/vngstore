import "server-only";
import { cache } from "react";
import { isPreview } from "@/lib/config";
import { createAdminClient } from "@/lib/supabase/server";

export const DEFAULT_CHRISTMAS_MESSAGE = "Felices fiestas · Regala Plata de Ley 925 esta Navidad";

export type ChristmasSettings = { enabled: boolean; message: string };

export const getChristmas = cache(async (): Promise<ChristmasSettings> => {
  if (isPreview()) return { enabled: false, message: DEFAULT_CHRISTMAS_MESSAGE };
  const { data } = await createAdminClient().from("settings").select("christmas_enabled, christmas_message").eq("id", 1).maybeSingle();
  return {
    enabled: !!data?.christmas_enabled,
    message: (data?.christmas_message as string | null)?.trim() || DEFAULT_CHRISTMAS_MESSAGE,
  };
});
