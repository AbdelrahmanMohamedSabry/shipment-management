import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCustomer } from "../../services/apiCustomers";
import toast from "react-hot-toast";

export function useEditCustomer() {
  const queryClient = useQueryClient();
  const { mutate: editCustomer, isPending: isEditing } = useMutation({
    mutationFn: ({ newCustomerData, id }) =>
      createEditCustomer(newCustomerData, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customersData"] });
      toast.success("تم تعديل بيانات العميل بنجاح");
    },
    onError: (error) => {
      toast.error(`فشل تعديل بيانات العميل: ${error.message}`);
    },
  });

  return { editCustomer, isEditing };
}
