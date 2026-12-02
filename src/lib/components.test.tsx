import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Field,
  Input,
  InputField,
  Select,
  Tabs,
} from "./index";

describe("Element component contracts", () => {
  it("calls action once and blocks disabled/loading actions", async () => {
    const click = vi.fn();
    const { rerender } = render(<Button onClick={click}>Save</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(click).toHaveBeenCalledTimes(1);
    rerender(
      <Button loading onClick={click}>
        Save
      </Button>,
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
    await userEvent.click(screen.getByRole("button"));
    expect(click).toHaveBeenCalledTimes(1);
    rerender(<Button disabled>Save</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });
  it("forwards native button and input attributes", () => {
    render(
      <>
        <Button type="submit" variant="quiet">
          Send
        </Button>
        <Input aria-label="Search" maxLength={30} />
      </>,
    );
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
    expect(screen.getByRole("textbox")).toHaveAttribute("maxlength", "30");
  });
  it("associates labels, hints, errors and invalid state", () => {
    render(
      <InputField
        label="Email"
        hint="Example only"
        error="Enter an email"
        type="email"
        required
      />,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("Example only Enter an email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toBeRequired();
  });
  it("generates unique IDs and preserves explicit IDs", () => {
    render(
      <>
        <InputField label="First" />
        <InputField label="Second" />
        <InputField id="third" label="Third" />
      </>,
    );
    expect(screen.getByLabelText("First").id).not.toBe(
      screen.getByLabelText("Second").id,
    );
    expect(screen.getByLabelText("Third").id).toBe("third");
  });
  it("supports controlled select and checkbox changes", async () => {
    const select = vi.fn(),
      check = vi.fn();
    render(
      <>
        <Select
          label="Size"
          options={[
            { value: "s", label: "Small" },
            { value: "l", label: "Large" },
          ]}
          onChange={select}
        />
        <Checkbox label="Agree" onChange={check} />
      </>,
    );
    await userEvent.selectOptions(screen.getByLabelText("Size"), "l");
    await userEvent.click(screen.getByLabelText("Agree"));
    expect(select).toHaveBeenCalledTimes(1);
    expect(check).toHaveBeenCalledTimes(1);
  });
  it("renders accessible field, status, badges and card slots", () => {
    render(
      <>
        <Field id="plain" label="Plain">
          <Input id="plain" />
        </Field>
        <Alert title="Saved">Up to date</Alert>
        <Alert title="Failure" tone="error">
          Try again
        </Alert>
        <Badge tone="warning">Review</Badge>
        <Card title="Example" footer="Footer">
          Content
        </Card>
      </>,
    );
    expect(screen.getByLabelText("Plain")).toBeVisible();
    expect(screen.getByRole("status")).toHaveTextContent("Saved");
    expect(screen.getByRole("alert")).toHaveTextContent("Failure");
    expect(screen.getByRole("article")).toHaveTextContent("Footer");
    expect(screen.getByText("Review")).toBeVisible();
  });
  it("supports tabs click, wraparound, Home, End and roving focus", async () => {
    render(
      <Tabs
        label="Views"
        items={[
          { id: "a", label: "Alpha", content: "First panel" },
          { id: "b", label: "Beta", content: "Second panel" },
          { id: "c", label: "Gamma", content: "Third panel" },
        ]}
      />,
    );
    const a = screen.getByRole("tab", { name: "Alpha" }),
      b = screen.getByRole("tab", { name: "Beta" }),
      c = screen.getByRole("tab", { name: "Gamma" });
    expect(a).toHaveAttribute("tabindex", "0");
    expect(b).toHaveAttribute("tabindex", "-1");
    a.focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(c).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Third panel");
    await userEvent.keyboard("{Home}");
    expect(a).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(c).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(a).toHaveFocus();
    await userEvent.click(b);
    expect(b).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("x");
    expect(b).toHaveFocus();
  });
  it("handles no tabs and replacement items", () => {
    const { rerender } = render(<Tabs label="Empty" items={[]} />);
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    rerender(
      <Tabs
        label="Empty"
        items={[{ id: "new", label: "New", content: "New content" }]}
      />,
    );
    expect(screen.getByRole("tab")).toHaveAttribute("aria-selected", "true");
  });
});

it("internal tabs never submit a containing consumer form", async () => {
  const submit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(
    <form onSubmit={submit}>
      <Tabs
        label="Form tabs"
        items={[
          { id: "one", label: "One", content: "One panel" },
          { id: "two", label: "Two", content: "Two panel" },
        ]}
      />
    </form>,
  );
  await userEvent.click(screen.getByRole("tab", { name: "Two" }));
  await userEvent.keyboard("{Enter}");
  expect(submit).not.toHaveBeenCalled();
  expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute(
    "type",
    "button",
  );
});
