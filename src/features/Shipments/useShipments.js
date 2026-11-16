import { useQuery } from "@tanstack/react-query";
import { getShipments } from "../../services/apiShipments";

export function useShipments() {
  const {
    isLoading,
    data: shipments,
    error,
  } = useQuery({
    queryKey: ["shipments"], //"I will store the result of getCabins() under the identity ["cabins"]."
    queryFn: getShipments,
  });
  return { isLoading, shipments, error };
}
