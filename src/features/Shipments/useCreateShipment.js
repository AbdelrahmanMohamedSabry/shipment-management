import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditShipment } from "../../services/apiShipments";
import toast from "react-hot-toast";

export function useCreateShipment() {
  const queryClient = useQueryClient();
  const { mutate: createShipment, isPending: isCreating } = useMutation({
    mutationFn: createEditShipment,
    retry: false,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });

      toast.success("تم اضافة شحنه جديده بنجاح");
    },
    onError: (error) => {
      toast.error(`فشل إضافة الشحنة: ${error.message}`);
    },
  });

  return { createShipment, isCreating };
}
