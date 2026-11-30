import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Checkbox } from "./Checkbox";

afterEach(cleanup);

it("Checkbox is named by its label and sets and clears the indeterminate state", () => {
  const { rerender } = render(
    <Checkbox
      label="Select all"
      indeterminate
      readOnly
    />,
  );
  const box = screen.getByRole("checkbox", { name: "Select all" }) as HTMLInputElement;
  expect(box.indeterminate).toBe(true);

  rerender(
    <Checkbox
      label="Select all"
      checked
      readOnly
    />,
  );
  expect(box.indeterminate).toBe(false);
  expect(box.checked).toBe(true);
});