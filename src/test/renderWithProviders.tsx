import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactElement } from "react";
import userEvent from "@testing-library/user-event";
import { render } from "@testing-library/react";
import { ExpensesProvider } from "../context/ExpensesProvider";
import { CurrencyProvider } from "../context/CurrencyProvider";
import { createMemoryRouter } from "react-router";
import { routes } from "../routes";
import { RouterProvider } from "react-router/dom";

export const renderWithProviders = (ui: ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        retryDelay: 0,
      },
    },
  });

  const user = userEvent.setup();

  render(
    <QueryClientProvider client={queryClient}>
      <ExpensesProvider>
        <CurrencyProvider>{ui}</CurrencyProvider>
      </ExpensesProvider>
    </QueryClientProvider>,
  );

  return { user, queryClient };
};

export const renderApp = (path = "/groupes/g1") => {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return renderWithProviders(<RouterProvider router={router} />);
};
