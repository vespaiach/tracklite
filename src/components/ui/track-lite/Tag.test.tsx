import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { labelColors } from "../../../contract/projects";
import { LabelTag, Swatches } from "./Tag";

afterEach(cleanup);

it("REQ-021: LabelTag draws each of the 8 label colours with its own fill and ink", () => {
  for (const color of labelColors) {
    render(<LabelTag color={color}>{`${color} label`}</LabelTag>);
    const tag = screen.getByText(`${color} label`);
    expect(tag.classList).toContain(`bg-label-${color}-bg`);
    expect(tag.classList).toContain(`text-label-${color}-ink`);
  }
});

it("C36: Swatches name each of the 8 colours, check the value and report the chosen one", () => {
  const onChange = vi.fn();
  render(
    <Swatches
      name="color"
      value="green"
      onChange={onChange}
    />,
  );

  expect(screen.getByRole("radiogroup", { name: "Color" })).toBeTruthy();
  expect(screen.getAllByRole("radio").map((radio) => radio.getAttribute("aria-label"))).toEqual([
    "Gray",
    "Red",
    "Orange",
    "Yellow",
    "Green",
    "Blue",
    "Purple",
    "Pink",
  ]);
  expect((screen.getByRole("radio", { name: "Green" }) as HTMLInputElement).checked).toBe(true);

  fireEvent.click(screen.getByRole("radio", { name: "Blue" }));
  expect(onChange).toHaveBeenCalledWith("blue");
});