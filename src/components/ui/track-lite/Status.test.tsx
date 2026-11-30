import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { PriorityIcon, StatusIcon } from "./Status";

afterEach(cleanup);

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