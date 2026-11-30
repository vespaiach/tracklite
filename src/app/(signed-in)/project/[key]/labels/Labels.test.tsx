import { cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ToastProvider } from "../../../../../components/toast";
import type { ActionResult, Label, ProjectSummary } from "../../../../../contract";
import { done, pendingAction, refused, renderForm, sentFields } from "../../../../../test/forms";
import { Labels, type LabelsActions } from "./Labels";

const router = vi.hoisted(() => ({ refresh: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

afterEach(() => {
  cleanup();
  router.refresh.mockClear();
});

const web: ProjectSummary = { key: "WEB", name: "Website", archivedAt: null };
const archivedWeb: ProjectSummary = { ...web, archivedAt: "2026-10-01T10:00:00.000Z" };

const typical: Label[] = [
  { id: "id-backend", name: "backend", color: "blue", issueCount: 7 },
  { id: "id-bug", name: "bug", color: "red", issueCount: 9 },
  { id: "id-docs", name: "docs", color: "gray", issueCount: 0 },
  { id: "id-frontend", name: "frontend", color: "green", issueCount: 12 },
  { id: "id-safari", name: "Safari", color: "orange", issueCount: 1 },
];

type Stubs = { [Name in keyof LabelsActions]: ReturnType<typeof vi.fn<LabelsActions[Name]>> };

function renderLabels({
  project = web,
  labels = typical,
  ...overrides
}: Partial<LabelsActions> & { project?: ProjectSummary; labels?: Label[] } = {}) {
  const actions = {
    createLabel: vi.fn(async () => done),
    updateLabel: vi.fn(async () => done),
    deleteLabel: vi.fn(async () => done),
    ...overrides,
  } as Stubs;
  const view = renderForm(
    <Labels
      project={project}
      labels={labels}
      {...actions}
    />,
  );
  const show = (shown: Label[]) =>
    view.rerender(
      <ToastProvider>
        <Labels
          project={project}
          labels={shown}
          {...actions}
        />
      </ToastProvider>,
    );
  return { ...actions, view, show };
}

function labelList() {
  return screen.getByRole("list", { name: "Labels" });
}

function labelNames() {
  return within(labelList())
    .getAllByRole("listitem")
    .map((item) => item.firstElementChild?.textContent);
}

function row(name: string) {
  const found = within(labelList())
    .getAllByRole("listitem")
    .find((item) => item.firstElementChild?.textContent === name);
  if (!found) throw new Error(`No row for ${name}`);
  return found;
}

function openCreate() {
  fireEvent.click(screen.getByRole("button", { name: "New label" }));
  return screen.getByRole("form", { name: "New label" });
}

function openEdit(name: string) {
  fireEvent.click(screen.getByRole("button", { name: `Edit ${name}` }));
  return screen.getByRole("form", { name: `Edit ${name}` });
}

function openDelete(name: string) {
  fireEvent.click(screen.getByRole("button", { name: `Delete ${name}` }));
  return screen.getByRole("dialog", { name: `Delete ${name}?` });
}

function renamed(name: string) {
  return typical.map((label) => (label.id === "id-bug" ? { ...label, name } : label));
}

it("REQ-021, C36: lists each label in its colour with its issue count, linking to the list filtered by it", () => {
  renderLabels();

  expect(labelNames()).toEqual(["backend", "bug", "docs", "frontend", "Safari"]);
  expect(within(row("bug")).getByText("bug").className).toContain("bg-label-red-bg");
  expect(within(row("backend")).getByRole("link", { name: "7 issues" }).getAttribute("href")).toBe(
    "/project/WEB/list?label=backend",
  );
  expect(within(row("Safari")).getByRole("link", { name: "1 issue" })).toBeTruthy();
  expect(row("docs").textContent).toContain("No issues");
  expect(within(row("docs")).queryByRole("link")).toBeNull();
});

it("STD-7: an empty project names the next action, and Create one. opens the new label form", () => {
  renderLabels({ labels: [] });

  expect(screen.getByText("No labels yet.")).toBeTruthy();
  expect(screen.queryByRole("list", { name: "Labels" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Create one." }));

  expect(screen.getByRole("form", { name: "New label" })).toBeTruthy();
});

it("REQ-021, STD-5: creating a label is disabled while saving, then sends its project, name and colour and closes the form", async () => {
  const save = pendingAction();
  renderLabels({ createLabel: save.act });
  const form = openCreate();

  const name = within(form).getByLabelText("Name");
  await waitFor(() => expect(document.activeElement).toBe(name));
  fireEvent.change(name, { target: { value: "performance" } });
  expect((within(form).getByRole("radio", { name: "Gray" }) as HTMLInputElement).checked).toBe(true);
  fireEvent.click(within(form).getByRole("radio", { name: "Blue" }));
  fireEvent.click(within(form).getByRole("button", { name: "Create label" }));

  const saving = (await within(form).findByRole("button", { name: "Creating…" })) as HTMLButtonElement;
  expect(saving.disabled).toBe(true);
  expect(sentFields(save.act)).toEqual({ key: "WEB", name: "performance", color: "blue" });

  save.settle(done);

  await waitFor(() => expect(screen.queryByRole("form", { name: "New label" })).toBeNull());
});

it("REQ-021, REQ-021.2: create field errors show under Name and the colours and keep what was typed", async () => {
  renderLabels({
    createLabel: vi.fn(async () =>
      refused("invalid", "Check the highlighted fields", {
        name: "Label already exists",
        color: "Choose a color",
      }),
    ),
  });
  const form = openCreate();

  fireEvent.change(within(form).getByLabelText("Name"), { target: { value: "BUG" } });
  fireEvent.click(within(form).getByRole("button", { name: "Create label" }));

  expect(await within(form).findByText("Label already exists")).toBeTruthy();
  const name = within(form).getByLabelText("Name") as HTMLInputElement;
  expect(name.value).toBe("BUG");
  expect(name.getAttribute("aria-invalid")).toBe("true");

  const error = within(form).getByText("Choose a color");
  const color = within(form).getByRole("radiogroup", { name: "Color" });
  expect(color.getAttribute("aria-describedby")).toBe(error.closest("[id]")?.id);
});

it("REQ-021.1, C36: editing bug starts from its name and colour, is read-only while saving, then sends the new name and colour and closes", async () => {
  const save = pendingAction();
  renderLabels({ updateLabel: save.act });
  const form = openEdit("bug");

  const name = within(form).getByLabelText("Name") as HTMLInputElement;
  expect(name.value).toBe("bug");
  expect((within(form).getByRole("radio", { name: "Red" }) as HTMLInputElement).checked).toBe(true);
  fireEvent.change(name, { target: { value: "defect" } });
  fireEvent.click(within(form).getByRole("radio", { name: "Purple" }));
  fireEvent.click(within(form).getByRole("button", { name: "Save" }));

  await waitFor(() => expect(name.readOnly).toBe(true));
  expect((within(form).getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
  expect(sentFields(save.act)).toEqual({ id: "id-bug", name: "defect", color: "purple" });

  save.settle(done);

  await waitFor(() => expect(screen.queryByRole("form", { name: "Edit bug" })).toBeNull());
});

it("STD-3: an edit field error shows under the name and keeps what was typed", async () => {
  renderLabels({
    updateLabel: vi.fn(async () =>
      refused("invalid", "Check the highlighted fields", { name: "Name required" }),
    ),
  });
  const form = openEdit("bug");

  fireEvent.change(within(form).getByLabelText("Name"), { target: { value: "  " } });
  fireEvent.click(within(form).getByRole("button", { name: "Save" }));

  expect(await within(form).findByText("Name required")).toBeTruthy();
  expect((within(form).getByLabelText("Name") as HTMLInputElement).value).toBe("  ");
});

it("REQ-021.5: deleting asks with the issue count; cancelling keeps the label, confirming shows Deleting… then deletes it", async () => {
  let settle!: (result: ActionResult<null>) => void;
  const deleteLabel = vi.fn(
    () =>
      new Promise<ActionResult<null>>((resolve) => {
        settle = resolve;
      }),
  );
  renderLabels({ deleteLabel });

  const cancelled = openDelete("frontend");
  expect(cancelled.textContent).toContain("It will be removed from 12 issues.");
  fireEvent.click(within(cancelled).getByRole("button", { name: "Cancel" }));

  expect(screen.queryByRole("dialog")).toBeNull();
  expect(deleteLabel).not.toHaveBeenCalled();

  const dialog = openDelete("frontend");
  fireEvent.click(within(dialog).getByRole("button", { name: "Delete label" }));

  const deleting = (await within(dialog).findByRole("button", { name: "Deleting…" })) as HTMLButtonElement;
  expect(deleting.disabled).toBe(true);
  expect(deleteLabel).toHaveBeenCalledWith({ id: "id-frontend" });
  settle(done);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("REQ-013.5: an archived project lists labels with no edit controls", () => {
  renderLabels({ project: archivedWeb });

  expect(row("bug")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "New label" })).toBeNull();
  expect(screen.queryByRole("button", { name: /^(Edit|Delete) / })).toBeNull();
});

it("REQ-013.6, STD-9: a refused edit toasts the server's message and keeps the typed name; a label gone meanwhile also refreshes the page", async () => {
  const refusals = [
    refused("forbidden", "This project is archived"),
    refused("notFound", "That label no longer exists"),
  ];
  renderLabels({ updateLabel: vi.fn(async () => refusals.shift() ?? done) });
  const form = openEdit("bug");

  fireEvent.change(within(form).getByLabelText("Name"), { target: { value: "defect" } });
  fireEvent.click(within(form).getByRole("button", { name: "Save" }));

  expect(await screen.findByText("This project is archived")).toBeTruthy();
  expect((within(form).getByLabelText("Name") as HTMLInputElement).value).toBe("defect");
  expect(router.refresh).not.toHaveBeenCalled();

  const save = within(form).getByRole("button", { name: "Save" }) as HTMLButtonElement;
  await waitFor(() => expect(save.disabled).toBe(false));
  fireEvent.click(save);

  expect(await screen.findByText("That label no longer exists")).toBeTruthy();
  expect(router.refresh).toHaveBeenCalledOnce();
});

it("NFR-007: New label moves focus into the form; Escape and Create label return it to New label", async () => {
  renderLabels();

  const escaping = openCreate();
  await waitFor(() => expect(document.activeElement).toBe(within(escaping).getByLabelText("Name")));
  fireEvent.keyDown(within(escaping).getByLabelText("Name"), { key: "Escape" });
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "New label" })));

  const saving = openCreate();
  fireEvent.change(within(saving).getByLabelText("Name"), { target: { value: "performance" } });
  fireEvent.click(within(saving).getByRole("button", { name: "Create label" }));
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "New label" })));
});

it("NFR-007: Edit moves focus into the form; Escape and Save return it to the label's Edit button", async () => {
  const { show } = renderLabels();

  const escaping = openEdit("bug");
  await waitFor(() => expect(document.activeElement).toBe(within(escaping).getByLabelText("Name")));
  fireEvent.keyDown(within(escaping).getByLabelText("Name"), { key: "Escape" });
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Edit bug" })));

  const saving = openEdit("bug");
  fireEvent.change(within(saving).getByLabelText("Name"), { target: { value: "defect" } });
  fireEvent.click(within(saving).getByRole("button", { name: "Save" }));
  await waitFor(() => expect(screen.queryByRole("form", { name: "Edit bug" })).toBeNull());
  show(renamed("defect"));

  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Edit defect" })),
  );
});