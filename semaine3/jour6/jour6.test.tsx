import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AddProduct } from "./AddProduct";
import type { Product } from "./api";
import { Products } from "./Products";

function renderWithClient() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <AddProduct />
      <Products />
    </QueryClientProvider>,
  );
}

function fakeApi(initial: Product[]) {
  let products = [...initial];
  const fetchMock = vi.fn(async (_url: string, init?: RequestInit) => {
    if (init?.method === "POST") {
      const body = JSON.parse(String(init.body)) as { name: string; price: number };
      const created = { id: products.length + 1, ...body };
      products = [...products, created];
      return new Response(JSON.stringify(created), { status: 201 });
    }
    return new Response(JSON.stringify(products), { status: 200 });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("jour 6", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("affiche « Chargement... » puis la liste", async () => {
    fakeApi([{ id: 1, name: "Stylo", price: 2 }]);
    renderWithClient();
    expect(screen.getByText(/Chargement\.\.\./)).toBeInTheDocument();
    expect(await screen.findByText(/Stylo/)).toBeInTheDocument();
  });

  it("affiche une erreur quand le serveur ne répond pas", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    renderWithClient();
    expect(await screen.findByText(/Erreur/)).toBeInTheDocument();
  });

  it("après Ajouter, la liste se met à jour (invalidateQueries)", async () => {
    const fetchMock = fakeApi([{ id: 1, name: "Stylo", price: 2 }]);
    renderWithClient();
    await screen.findByText(/Stylo/);

    await userEvent.type(screen.getByLabelText("Nom"), "Gomme");
    await userEvent.type(screen.getByLabelText("Prix"), "3");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter" }));

    expect(await screen.findByText(/Gomme/)).toBeInTheDocument();
    const post = fetchMock.mock.calls.find(([, init]) => init?.method === "POST");
    expect(JSON.parse(String(post?.[1]?.body))).toEqual({ name: "Gomme", price: 3 });
    const gets = fetchMock.mock.calls.filter(([, init]) => init?.method !== "POST");
    expect(gets.length).toBeGreaterThanOrEqual(2);
  });
});
