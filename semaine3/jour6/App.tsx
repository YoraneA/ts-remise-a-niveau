import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { AddProduct } from "./AddProduct";
import { Products } from "./Products";

export default function App() {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: 1 } } }));
  return (
    <QueryClientProvider client={queryClient}>
      <AddProduct />
      <Products />
    </QueryClientProvider>
  );
}
