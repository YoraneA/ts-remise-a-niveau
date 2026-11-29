// Fourni : vérifie les états de l'écran et la validation du formulaire (jour 7), avec un fetch simulé.
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TasksScreen } from "./TasksScreen";

type Task = { id: number; title: string; status: "todo" | "doing" | "done"; dueDate: string | null; createdAt: string };

function renderScreen() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <TasksScreen />
    </QueryClientProvider>,
  );
}

function fakeApi(initial: Task[]) {
  let tasks = [...initial];
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method ?? "GET";
    if (method === "POST") {
      const body = JSON.parse(String(init?.body)) as { title: string };
      const task: Task = { id: tasks.length + 1, title: body.title, status: "todo", dueDate: null, createdAt: new Date().toISOString() };
      tasks = [...tasks, task];
      return new Response(JSON.stringify(task), { status: 201 });
    }
    if (method === "PATCH") {
      const id = Number(url.split("/").pop());
      const body = JSON.parse(String(init?.body)) as { status: Task["status"] };
      tasks = tasks.map((t) => (t.id === id ? { ...t, status: body.status } : t));
      return new Response(JSON.stringify(tasks.find((t) => t.id === id)), { status: 200 });
    }
    return new Response(JSON.stringify(tasks), { status: 200 });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const task = (id: number, title: string): Task => ({ id, title, status: "todo", dueDate: null, createdAt: "2025-01-01T00:00:00.000Z" });

describe("jour 7 : TasksScreen", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("affiche « Chargement... » puis la liste", async () => {
    fakeApi([task(1, "Préparer la démo")]);
    renderScreen();
    expect(screen.getByText(/Chargement\.\.\./)).toBeInTheDocument();
    expect(await screen.findByText(/Préparer la démo/)).toBeInTheDocument();
  });

  it("affiche « Aucune tâche » quand la liste est vide", async () => {
    fakeApi([]);
    renderScreen();
    expect(await screen.findByText(/Aucune tâche/i)).toBeInTheDocument();
  });

  it("affiche une erreur quand l'API échoue", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("boom", { status: 500 })));
    renderScreen();
    expect(await screen.findByText(/Erreur/)).toBeInTheDocument();
  });

  it("un titre vide est refusé avant tout envoi", async () => {
    const fetchMock = fakeApi([]);
    renderScreen();
    await screen.findByText(/Aucune tâche/i);
    await userEvent.type(screen.getByLabelText("Titre"), "   ");
    await userEvent.click(screen.getByRole("button", { name: "Créer" }));
    expect(fetchMock.mock.calls.some(([, init]) => init?.method === "POST")).toBe(false);
  });

  it("créer une tâche met la liste à jour sans recharger", async () => {
    const fetchMock = fakeApi([]);
    renderScreen();
    await screen.findByText(/Aucune tâche/i);
    await userEvent.type(screen.getByLabelText("Titre"), "  Relire le diff  ");
    await userEvent.click(screen.getByRole("button", { name: "Créer" }));
    expect(await screen.findByText(/Relire le diff/)).toBeInTheDocument();
    const post = fetchMock.mock.calls.find(([, init]) => init?.method === "POST");
    expect(JSON.parse(String(post?.[1]?.body))).toMatchObject({ title: "Relire le diff" });
  });
});
