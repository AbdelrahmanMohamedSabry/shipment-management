import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCustomer } from "../../services/apiCustomers";
import toast from "react-hot-toast";

export function useCreateCustomer() {
  const queryClient = useQueryClient();
  const { mutate: createCustomer, isPending: isCreating } = useMutation({
    mutationFn: createEditCustomer,
    retry: false,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["CustomersData"] });
      toast.success("تم اضافة عميل جديد بنجاح");
    },
    onError: (error) => {
      toast.error(`فشل إضافة هذا العميل: ${error.message}`);
    },
  });

  return { createCustomer, isCreating };
}
