import { cleanup, render, screen } from "@testing-library/react";
import { Inbox } from "lucide-react";
import { afterEach, expect, it } from "vitest";
import { EmptyState } from "./EmptyState";

afterEach(cleanup);

it("C42: EmptyState shows its title as a heading, then the body and actions, with the icon hidden from assistive tech", () => {
  render(
    <EmptyState
      icon={<Inbox data-testid="icon" />}
      title="Not found"
      heading="h1"
      actions={<a href="/my-issues">Go to My issues</a>}>
      That page doesn’t exist.
    </EmptyState>,
  );
  const heading = screen.getByRole("heading", { level: 1, name: "Not found" });
  expect(heading.nextElementSibling?.textContent).toBe("That page doesn’t exist.");
  expect(screen.getByRole("link", { name: "Go to My issues" })).toBeTruthy();
  expect(screen.getByTestId("icon").closest("[aria-hidden='true']")).not.toBeNull();
});