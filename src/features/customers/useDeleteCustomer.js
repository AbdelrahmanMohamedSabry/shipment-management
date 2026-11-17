import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCustomer as deleteCustomerApi } from "../../services/apiCustomers";
import toast from "react-hot-toast";

export function useDeleteCustomer() {
  const queryClient = useQueryClient();
  const { mutate: deleteCustomer, isPending: isDeleting } = useMutation({
    mutationFn: deleteCustomerApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customersData"] });
      toast.success(`تم ازالة بيانات ذلك العميل بنجاح`);
    },
    onError: (error) => {
      toast.error(`فشل ازالة العميل من جدول البيانات: ${error.message}`);
    },
  });
  return { deleteCustomer, isDeleting };
}
