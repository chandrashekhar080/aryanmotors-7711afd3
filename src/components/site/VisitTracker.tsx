import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export function VisitTracker() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (path.startsWith("/admin")) return;
    void supabase.from("site_visits").insert({ path: path.slice(0, 300) }).then(({ error }) => { if (error) console.error("Could not record page view", error.message); });
  }, [path]);
  return null;
}
