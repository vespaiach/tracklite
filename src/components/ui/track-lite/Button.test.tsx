import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Button } from "./Button";

afterEach(cleanup);

it("Button defaults to type=button and can be disabled", () => {
  render(
    <Button
      tone="danger"
      disabled>
      Deactivate
    </Button>,
  );

  const button = screen.getByRole("button", { name: "Deactivate" }) as HTMLButtonElement;
  expect(button.type).toBe("button");
  expect(button.disabled).toBe(true);
});

it("Button: a busy label replaces the text, shows a spinner and disables the button until busy clears", () => {
  const { rerender } = render(<Button busy="Saving…">Save</Button>);
  const button = screen.getByRole("button", { name: "Saving…" }) as HTMLButtonElement;
  expect(button.textContent).toBe("Saving…");
  expect(button.disabled).toBe(true);
  expect(button.getAttribute("aria-busy")).toBe("true");
  expect(button.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");

  rerender(<Button>Save</Button>);
  expect(button.textContent).toBe("Save");
  expect(button.disabled).toBe(false);
  expect(button.hasAttribute("aria-busy")).toBe(false);
  expect(button.querySelector("svg")).toBeNull();
});