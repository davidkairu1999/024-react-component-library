import { StrictMode, useState } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "./index";
beforeEach(() => {
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.open = true;
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.open = false;
    },
  });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  Reflect.deleteProperty(HTMLDialogElement.prototype, "showModal");
  Reflect.deleteProperty(HTMLDialogElement.prototype, "close");
});
it("initially-open controlled dialog survives StrictMode cleanup and dismisses once", async () => {
  vi.spyOn(HTMLDialogElement.prototype, "showModal").mockImplementation(
    function (this: HTMLDialogElement) {
      this.open = true;
    },
  );
  vi.spyOn(HTMLDialogElement.prototype, "close").mockImplementation(function (
    this: HTMLDialogElement,
  ) {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  });
  const dismissed = vi.fn();
  function Consumer() {
    const [open, setOpen] = useState(true);
    return (
      <Dialog
        open={open}
        title="Initially open"
        onClose={() => {
          dismissed();
          setOpen(false);
        }}
      >
        <p>Content</p>
      </Dialog>
    );
  }
  render(
    <StrictMode>
      <Consumer />
    </StrictMode>,
  );
  const dialog = screen.getByRole("dialog");
  expect(dialog).toHaveAttribute("open");
  expect(dismissed).not.toHaveBeenCalled();
  const event = new Event("cancel", { bubbles: false, cancelable: true });
  fireEvent(dialog, event);
  expect(event.defaultPrevented).toBe(true);
  expect(dismissed).toHaveBeenCalledTimes(1);
  expect(dialog).not.toHaveAttribute("open");
});
it("internal Close button is non-submitting and calls its controlled callback once", async () => {
  vi.spyOn(HTMLDialogElement.prototype, "showModal").mockImplementation(
    function (this: HTMLDialogElement) {
      this.open = true;
    },
  );
  vi.spyOn(HTMLDialogElement.prototype, "close").mockImplementation(function (
    this: HTMLDialogElement,
  ) {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  });
  const close = vi.fn(),
    submit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(
    <form onSubmit={submit}>
      <Dialog open title="Close contract" onClose={close}>
        Content
      </Dialog>
    </form>,
  );
  const button = screen.getByRole("button", { name: "Close dialog" });
  expect(button).toHaveAttribute("type", "button");
  await userEvent.click(button);
  expect(close).toHaveBeenCalledTimes(1);
  expect(submit).not.toHaveBeenCalled();
});
