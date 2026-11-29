import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditShipment } from "../../services/apiShipments";
import toast from "react-hot-toast";

export function useEditShipment() {
  const queryClient = useQueryClient();
  const { mutate: editShipment, isPending: isEditing } = useMutation({
    mutationFn: (variables) => {
      console.log("Mutation Variables:", variables);

      const { newShipmentData, id } = variables;

      console.log("Extracted Data:", newShipmentData);
      console.log("Extracted ID:", id);

      return createEditShipment(newShipmentData, id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
      toast.success("تم تعديل الشحنه بنجاح");
    },
    onError: (error) => {
      toast.error(`فشل تعديل الشحنة: ${error.message}`);
    },
  });

  return { editShipment, isEditing };
}
