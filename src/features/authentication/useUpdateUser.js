import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updataCurrentUser } from "../../services/apiAuth";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  const { isLoading: isUpdating, mutate: updateUser } = useMutation({
    mutationFn: updataCurrentUser,
    onSuccess: () => {
      toast.success(" user account successfully updated"); //Shows a notification.

      queryClient.invalidateQueries({ queryKey: ["user"] }); //Marks cached user data as stale.React Query then refetches user.
    },
    onError: (err) => toast.error(err.message),
  });
  return { updateUser, isUpdating };
}
