import "server-only";
import { createAdminClient } from "@/lib/supabase/server";
import { isPreview } from "@/lib/config";
import { DEFAULT_STORE_MODE, STORE_MODE_FIELDS, type StoreModeSettings } from "@/lib/store-mode-shared";

export async function getStoreModeSettings(): Promise<StoreModeSettings> {
  if (isPreview()) return DEFAULT_STORE_MODE;
  const { data } = await createAdminClient().from("settings").select(STORE_MODE_FIELDS).eq("id", 1).maybeSingle();
  return { ...DEFAULT_STORE_MODE, ...(data ?? {}) } as StoreModeSettings;
}
