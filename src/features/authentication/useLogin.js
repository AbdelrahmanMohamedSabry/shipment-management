import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: login, isLoading } = useMutation({
    //   const { login, isLoading } = useMutation({ //Error :login is not a function
    mutationFn: ({ email, password }) => loginApi({ email, password }),
    onSuccess: (user) => {
      //user is data returned from loginApi
      queryClient.setQueryData(["user"], user.user);
      // allows us to manually set some data into the React Query cache which  the same query key "user" then later we will read that data at useUser.
      navigate("/");
    },
    onError: (error) => {
      console.error("error", error);
      toast.error("provided email or password is incorrect");
    },
  });
  return { login, isLoading };
}
