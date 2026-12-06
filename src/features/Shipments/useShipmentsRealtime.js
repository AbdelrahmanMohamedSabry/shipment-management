import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import supabase from "../../services/supabase";

export function useShipmentsRealtime() {
  const queryClient = useQueryClient();

  useEffect(() => {
    console.log("Starting Shipments Realtime...");

    const channel = supabase
      .channel("shipments-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "shipments",
        },
        (payload) => {
          console.log("========== REALTIME EVENT ==========");
          console.log("Event:", payload.eventType);
          console.log("Old:", payload.old);
          console.log("New:", payload.new);

          queryClient.invalidateQueries({
            queryKey: ["shipments"],
          });
        },
      )
      .subscribe((status, err) => {
        console.log("Realtime status:", status);

        if (err) {
          console.error("Realtime error:", err);
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);
}
