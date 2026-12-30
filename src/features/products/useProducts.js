import { useQuery } from "@tanstack/react-query"
import { fetchGroceryProducts } from "../../api/products"

export function useProducts() {
  return useQuery({
    queryKey: ["products", "groceries"],
    queryFn: fetchGroceryProducts,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  })
}
