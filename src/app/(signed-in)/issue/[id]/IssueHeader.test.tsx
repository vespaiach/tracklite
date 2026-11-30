import { cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { ActionResult, Issue, Me, ProjectSummary } from "../../../../contract";
import { admin, alex, issue, sam } from "../../../../test/client-app";
import { done, renderForm } from "../../../../test/forms";
import { IssueHeader } from "./IssueHeader";

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

afterEach(() => {
  cleanup();
  router.push.mockReset();
});

const web: ProjectSummary = { key: "WEB", name: "Website", archivedAt: null };
const old: ProjectSummary = { key: "WEB", name: "Website", archivedAt: "2025-09-14T10:00:00.000Z" };

function renderHeader({
  me = sam,
  project = web,
  shown = issue(),
  remove = () => done,
}: {
  me?: Me;
  project?: ProjectSummary;
  shown?: Issue;
  remove?: () => Promise<ActionResult<null>> | ActionResult<null>;
} = {}) {
  const deleteIssue = vi.fn(async (_issue: { id: string }) => remove());
  renderForm(
    <IssueHeader
      project={project}
      issue={shown}
      me={{ username: me.username, admin: me.role === "admin" }}
      deleteIssue={deleteIssue}
    />,
  );
  return { header: within(screen.getByRole("banner")), deleteIssue };
}

async function askToDelete() {
  fireEvent.click(screen.getByRole("button", { name: "Issue actions" }));
  const item = await screen.findByRole("menuitem", { name: "Delete issue…" });
  item.focus();
  fireEvent.click(item);
  return screen.findByRole("alertdialog", { name: "Delete WEB-42?" });
}

function deferredResult<Data>() {
  let settle!: (result: ActionResult<Data>) => void;
  const result = new Promise<ActionResult<Data>>((resolve) => {
    settle = resolve;
  });
  return { answer: () => result, settle };
}

it("REQ-046, C34: the issue header is a breadcrumb to the project, with the details link and the issue ID", () => {
  const { header } = renderHeader();

  const crumbs = within(header.getByRole("navigation", { name: "Breadcrumb" }));
  expect(crumbs.getByRole("link", { name: "Project details" }).getAttribute("href")).toBe(
    "/project/WEB/detail",
  );
  expect(crumbs.getByRole("link", { name: "Website · WEB" }).getAttribute("href")).toBe("/project/WEB");
  const current = crumbs.getByText("WEB-42");
  expect(current.getAttribute("aria-current")).toBe("page");
  expect(current.getAttribute("title")).toBe("Fix login button");
  expect(header.queryByRole("navigation", { name: "Project views" })).toBeNull();
});

it("REQ-023, REQ-023.1, C34, NFR-007: Delete issue… in the ⋯ menu asks first; Cancel keeps it and returns focus to ⋯; confirming shows Deleting…, deletes and lands on the board", async () => {
  const deletion = deferredResult<null>();
  const { deleteIssue } = renderHeader({ remove: deletion.answer });

  fireEvent.click(within(await askToDelete()).getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("alertdialog")).toBeNull();
  expect(deleteIssue).not.toHaveBeenCalled();
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Issue actions" })),
  );

  const dialog = await askToDelete();
  expect(
    within(dialog).getByText(
      "“Fix login button” and its comments will be deleted permanently. You can’t undo this.",
    ),
  ).toBeTruthy();
  fireEvent.click(within(dialog).getByRole("button", { name: "Delete issue" }));

  const busy = await within(dialog).findByRole("button", { name: "Deleting…" });
  expect((busy as HTMLButtonElement).disabled).toBe(true);
  deletion.settle(done);

  await waitFor(() => expect(router.push).toHaveBeenCalledWith("/project/WEB"));
  expect(deleteIssue.mock.calls).toEqual([[{ id: "WEB-42" }]]);
});

it("REQ-023.2: a member who didn't create the issue gets no ⋯ menu, while an admin does", () => {
  renderHeader({ me: alex });
  expect(screen.queryByRole("button", { name: "Issue actions" })).toBeNull();
  cleanup();

  renderHeader({ me: { ...admin, username: "jordan", fullName: "Jordan Diaz", initials: "JD" } });
  expect(screen.getByRole("button", { name: "Issue actions" })).toBeTruthy();
});

it("REQ-013: an archived project's issue header shows Archived and no ⋯ menu, even for the creator", () => {
  const { header } = renderHeader({ project: old, shown: issue({ archived: true }) });

  expect(header.getByText("Archived")).toBeTruthy();
  expect(header.queryByRole("button", { name: "Issue actions" })).toBeNull();
});