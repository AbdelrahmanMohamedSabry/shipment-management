import { useQuery } from "@tanstack/react-query";
import { fetchCustomerData } from "../../services/apiCustomers";
export function useCustomers() {
  const {
    isLoading,
    data: customersData,
    error,
  } = useQuery({ queryKey: ["customersData"], queryFn: fetchCustomerData });
  return { isLoading, customersData, error };
}
