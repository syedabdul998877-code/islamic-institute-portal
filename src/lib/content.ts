import { queryOptions, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { defaults, type Content, type ContentKey } from "@/components/site/data";

export const contentQuery = queryOptions({
  queryKey: ["site_content"],
  queryFn: async () => {
    const { data, error } = await supabase.from("site_content").select("key,data");
    if (error) throw error;
    const map: Partial<Record<string, unknown>> = {};
    for (const row of data) map[row.key] = row.data;
    return map;
  },
  staleTime: 60_000,
});

/** Returns saved content for a section, falling back to the defaults field by field. */
export function useContent<K extends ContentKey>(key: K): Content[K] {
  const { data } = useQuery(contentQuery);
  const saved = data?.[key];
  if (saved && typeof saved === "object") return { ...defaults[key], ...(saved as object) } as Content[K];
  return defaults[key];
}
