import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Field, FieldError, Input, PasswordInput, Select } from "./Field";

afterEach(cleanup);

const help = "12 to 128 characters. Spaces count.";

it("Field: help, then error, then neither, sets aria-invalid and aria-describedby, and an error replaces the help", () => {
  const { rerender } = render(
    <Field
      label="New password"
      help={help}>
      {(props) => <Input {...props} />}
    </Field>,
  );
  const input = () => screen.getByLabelText("New password");
  expect(input().tagName).toBe("INPUT");
  const helpId = input().getAttribute("aria-describedby") ?? "";
  expect(document.getElementById(helpId)?.textContent).toBe(help);
  expect(input().hasAttribute("aria-invalid")).toBe(false);

  rerender(
    <Field
      label="New password"
      help={help}
      error="At least 12 characters">
      {(props) => <Input {...props} />}
    </Field>,
  );
  expect(input().getAttribute("aria-invalid")).toBe("true");
  const errorId = input().getAttribute("aria-describedby") ?? "";
  expect(document.getElementById(errorId)?.textContent).toContain("At least 12 characters");
  expect(screen.queryByText(help)).toBeNull();

  rerender(<Field label="New password">{(props) => <Input {...props} />}</Field>);
  expect(input().hasAttribute("aria-invalid")).toBe(false);
  expect(input().hasAttribute("aria-describedby")).toBe(false);
});

it("STD-3: FieldError shows its alert icon hidden from assistive tech", () => {
  render(<FieldError>Name required</FieldError>);
  const error = screen.getByText("Name required");
  expect(error.textContent).toBe("Name required");
  expect(error.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

it("Select is a native select that takes the Field's id and invalid state, with its chevron hidden", () => {
  render(
    <Field
      label="Role"
      error="Choose a role">
      {(props) => (
        <Select {...props}>
          <option>Member</option>
          <option>Admin</option>
        </Select>
      )}
    </Field>,
  );
  const select = screen.getByRole("combobox", { name: "Role" });
  expect(select.tagName).toBe("SELECT");
  expect(select.getAttribute("aria-invalid")).toBe("true");
  expect(select.parentElement?.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

it("C43: the password toggle shows the password as text and back, naming what it will do", () => {
  render(
    <Field label="Password">
      {(props) => (
        <PasswordInput
          {...props}
          defaultValue="correct horse"
        />
      )}
    </Field>,
  );
  const input = screen.getByLabelText("Password") as HTMLInputElement;
  expect(input.type).toBe("password");

  fireEvent.click(screen.getByRole("button", { name: "Show password" }));
  expect(input.type).toBe("text");
  expect(input.value).toBe("correct horse");

  const hide = screen.getByRole("button", { name: "Hide password" }) as HTMLButtonElement;
  expect(hide.type).toBe("button");
  fireEvent.click(hide);
  expect(input.type).toBe("password");
  expect(screen.getByRole("button", { name: "Show password" })).toBeTruthy();
});