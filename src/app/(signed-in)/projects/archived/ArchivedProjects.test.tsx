import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ArchivedProjects } from "./ArchivedProjects";

afterEach(cleanup);

it("REQ-013, C42: with no archived projects the page says “No archived projects.”", () => {
  render(<ArchivedProjects projects={[]} />);

  expect(screen.getByRole("heading", { name: "No archived projects." })).toBeTruthy();
  expect(screen.queryByRole("list")).toBeNull();
});

it("REQ-013.1, C37: an archived project is listed as “Name · KEY” with its archived date, opens its board and offers no Unarchive", () => {
  render(
    <ArchivedProjects
      projects={[{ key: "OLD", name: "Old site", archivedAt: "2025-09-14T10:00:00.000Z" }]}
    />,
  );

  const list = screen.getByRole("list", { name: "Archived projects" });
  expect(within(list).getByRole("link", { name: "Old site · OLD" }).getAttribute("href")).toBe(
    "/project/OLD",
  );
  expect(within(list).getByText("Sep 14, 2025")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
});