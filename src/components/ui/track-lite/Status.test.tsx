import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Priority, PriorityIcon, Status, StatusIcon } from "./Status";

afterEach(cleanup);

it("Status and Priority icons are named and draw Docket's Lucide glyph for their level", () => {
  render(
    <>
      <Status status="review" />
      <Priority priority="urgent" />
      <Priority priority="med" />
    </>,
  );

  expect(screen.getByRole("img", { name: "review" }).querySelector("svg.lucide-circle-dot")).toBeTruthy();
  expect(screen.getByRole("img", { name: "urgent" }).querySelector("svg.lucide-circle-alert")).toBeTruthy();
  expect(screen.getByRole("img", { name: "med" }).querySelector("svg.lucide-signal-medium")).toBeTruthy();
});

it("REQ-017, REQ-018: StatusIcon and PriorityIcon draw each status and priority as an image named by it", () => {
  render(
    <>
      {(["backlog", "progress", "review", "done", "canceled"] as const).map((status) => (
        <StatusIcon
          key={status}
          status={status}
        />
      ))}
      {(["urgent", "high", "med", "low", "none"] as const).map((priority) => (
        <PriorityIcon
          key={priority}
          priority={priority}
        />
      ))}
    </>,
  );

  const names = ["Backlog", "In Progress", "In Review", "Done", "Canceled"];
  const priorityNames = ["Urgent", "High", "Medium", "Low", "No priority"];
  for (const name of [...names, ...priorityNames]) {
    expect(screen.getByRole("img", { name }).tagName).toBe("svg");
  }
});