import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import "./noel.css";
import { CurrencyProvider } from "./context/CurrencyProvider.tsx";
import { ExpensesProvider } from "./context/ExpensesProvider.tsx";
import { RouterProvider } from "react-router/dom";
import { router } from "./routes.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
        <ExpensesProvider>
            <CurrencyProvider>
                <RouterProvider router={router} />
            </CurrencyProvider>
        </ExpensesProvider>
    </QueryClientProvider>
  </StrictMode>,
);
