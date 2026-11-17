import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteShipments as deleteShipmentsApi } from "../../services/apiShipments";
import toast from "react-hot-toast";

export function useChargeShipment() {
  const queryClient = useQueryClient();
  const { mutate: deleteShipments, isPending: isDeleting } = useMutation({
    mutationFn: deleteShipmentsApi,
    onSuccess: (_, ids) => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
      toast.success(`تم شحن  ${ids.length} زبائن بنجاح`);
    },
    onError: (error) => {
      toast.error(`فشل شحن البضاعه: ${error.message}`);
    },
  });
  return { deleteShipments, isDeleting };
}
