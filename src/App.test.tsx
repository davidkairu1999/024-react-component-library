import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
it("gallery runs actual button and validation examples", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: "Save changes" }));
  expect(screen.getByText("1 actions triggered")).toBeVisible();
  await userEvent.click(screen.getByRole("button", { name: "Reset demo" }));
  expect(screen.getByText("0 actions triggered")).toBeVisible();
  await userEvent.click(
    screen.getByRole("button", { name: "Validate example" }),
  );
  expect(screen.getByLabelText("Workspace name")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await userEvent.type(screen.getByLabelText("Workspace name"), "Studio");
  await userEvent.click(
    screen.getByRole("button", { name: "Validate example" }),
  );
  expect(screen.getByText("Looks good")).toBeVisible();
});
