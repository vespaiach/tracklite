import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { AppShell } from "../../components/ui/track-lite";
import NotFound from "./not-found";

it("M0.4, STD-4, C42: Not found has the view header's Open menu, a Not found heading and a “Go to My issues” link that loads /my-issues", () => {
  render(
    <AppShell rail={<nav aria-label="Sidebar rows" />}>
      <NotFound />
    </AppShell>,
  );

  expect(screen.getByRole("button", { name: "Open menu" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 1, name: "Not found" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Go to My issues" }).getAttribute("href")).toBe("/my-issues");
});