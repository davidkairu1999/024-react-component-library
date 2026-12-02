import { useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  InputField,
  Select,
  Tabs,
} from "./lib";

const examples = {
  button: '<Button variant="primary">Save changes</Button>',
  field: '<InputField label="Workspace name" hint="Visible to your team." />',
  tabs: '<Tabs label="Project views" items={views} />',
  dialog:
    '<Dialog open={open} onClose={() => setOpen(false)} title="Create workspace">…</Dialog>',
};
function Example({
  title,
  description,
  code,
  children,
}: {
  title: string;
  description: string;
  code: string;
  children: React.ReactNode;
}) {
  return (
    <section className="example" id={title.toLowerCase().replaceAll(" ", "-")}>
      <div className="example-heading">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="specimen">{children}</div>
      <details>
        <summary>View usage</summary>
        <pre>
          <code>{code}</code>
        </pre>
      </details>
    </section>
  );
}
export default function App() {
  const [variant, setVariant] = useState<"primary" | "secondary" | "quiet">(
    "primary",
  );
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [name, setName] = useState("");
  const [validated, setValidated] = useState(false);
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState(false);
  const [workspace, setWorkspace] = useState("");
  return (
    <>
      <a href="#main" className="skip">
        Skip to components
      </a>
      <header className="topbar">
        <a className="brand" href="#main">
          <span className="brand-mark" aria-hidden="true">
            e.
          </span>
          element<span className="brand-caption">/ design system</span>
        </a>
        <div className="top-meta">
          <Badge>v1.0</Badge>
          <span>React + TypeScript</span>
        </div>
      </header>
      <div className="app-shell">
        <aside>
          <p className="nav-label">THE LIBRARY</p>
          <nav aria-label="Component sections">
            <a href="#overview">Overview</a>
            <a href="#buttons">Buttons</a>
            <a href="#form-controls">Form controls</a>
            <a href="#feedback">Feedback</a>
            <a href="#tabs">Tabs</a>
            <a href="#dialog">Dialog</a>
            <a href="#tokens">Design tokens</a>
          </nav>
          <div className="sidebar-note">
            <strong>
              Small parts.
              <br />
              Considered systems.
            </strong>
            <p>Interactive components for your next interface.</p>
            <span>Project 024 · Educational MVP</span>
          </div>
        </aside>
        <main id="main">
          <section className="hero" id="overview">
            <div>
              <p className="eyebrow">BUILD WITH INTENTION</p>
              <h1>
                Good interfaces
                <br />
                start here.
              </h1>
              <p className="hero-description">
                A compact collection of thoughtful, accessible React primitives.
                Explore the states, try the interactions, make them your own.
              </p>
              <a className="hero-link" href="#buttons">
                Explore the components
              </a>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="tile tile-a">Aa</div>
              <div className="tile tile-b">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="tile tile-c">✓</div>
              <div className="tile tile-d">
                <i></i>
              </div>
            </div>
          </section>
          <div className="intro-strip">
            <span>
              <strong>11</strong> reusable components
            </span>
            <span>
              <strong>Typed</strong> public APIs
            </span>
            <span>
              <strong>Native</strong> dialog behavior
            </span>
          </div>
          <Example
            title="Buttons"
            description="Clear actions, with a state for every moment."
            code={examples.button}
          >
            <div className="control-grid">
              <Select
                label="Button variant"
                value={variant}
                onChange={(event) => {
                  const value = event.target.value;
                  if (
                    value === "primary" ||
                    value === "secondary" ||
                    value === "quiet"
                  )
                    setVariant(value);
                }}
                options={["primary", "secondary", "quiet"].map((value) => ({
                  value,
                  label: value[0].toUpperCase() + value.slice(1),
                }))}
              />
              <div>
                <Checkbox
                  label="Loading state"
                  checked={loading}
                  onChange={(event) => setLoading(event.target.checked)}
                />
                <Checkbox
                  label="Disabled state"
                  checked={disabled}
                  onChange={(event) => setDisabled(event.target.checked)}
                />
              </div>
            </div>
            <div className="button-row">
              <Button
                variant={variant}
                loading={loading}
                disabled={disabled}
                onClick={() => setClicks(clicks + 1)}
              >
                Save changes
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setClicks(0);
                  setLoading(false);
                  setDisabled(false);
                }}
              >
                Reset demo
              </Button>
              <span role="status">{clicks} actions triggered</span>
            </div>
          </Example>
          <Example
            title="Form controls"
            description="Labels, descriptions and useful validation are part of the component."
            code={examples.field}
          >
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setValidated(true);
              }}
              noValidate
            >
              <div className="control-grid">
                <InputField
                  label="Workspace name"
                  placeholder="e.g. Studio North"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  hint="Use at least 3 characters."
                  error={
                    validated && name.trim().length < 3
                      ? "Enter a name with at least 3 characters."
                      : undefined
                  }
                />
                <Select
                  label="Team size"
                  options={[
                    { value: "small", label: "1–5 people" },
                    { value: "medium", label: "6–20 people" },
                  ]}
                />
              </div>
              <div className="button-row">
                <Button type="submit">Validate example</Button>
                {validated && name.trim().length >= 3 && (
                  <Badge tone="success">Looks good</Badge>
                )}
              </div>
            </form>
          </Example>
          <Example
            title="Feedback"
            description="Communicate status with words, color and consistent hierarchy."
            code={
              '<Alert title="All changes saved" tone="success">Your workspace is up to date.</Alert>'
            }
          >
            <div className="feedback-grid">
              <Card
                title="Studio workspace"
                footer={
                  <div className="button-row">
                    <Badge tone="success">Active</Badge>
                    <Badge tone="warning">Review needed</Badge>
                  </div>
                }
              >
                <p>
                  A reusable card with a title, content and optional footer.
                </p>
              </Card>
              <Alert title="All changes saved" tone="success">
                Your workspace is up to date. This is an interactive component
                gallery, using fictional data.
              </Alert>
            </div>
          </Example>
          <Example
            title="Tabs"
            description="Arrow keys, Home and End move focus and activate each view."
            code={examples.tabs}
          >
            <Tabs
              label="Component documentation"
              items={[
                {
                  id: "overview",
                  label: "Overview",
                  content: (
                    <>
                      <h3>Simple by design</h3>
                      <p>
                        Each primitive has a small, typed API. Components share
                        tokens and native semantics.
                      </p>
                    </>
                  ),
                },
                {
                  id: "accessibility",
                  label: "Accessibility",
                  content: (
                    <>
                      <h3>Keyboard comes first</h3>
                      <p>
                        Tabs use roving focus. Dialogs use the browser’s modal
                        behavior. Visible labels and focus outlines stay part of
                        the system.
                      </p>
                    </>
                  ),
                },
                {
                  id: "installation",
                  label: "Installation",
                  content: (
                    <>
                      <h3>Use it locally</h3>
                      <p>
                        Build and pack the library, then install the tarball in
                        another React project. Import components and the
                        exported stylesheet.
                      </p>
                      <code>
                        import {"{ Button }"} from 'element-react-kit'
                      </code>
                    </>
                  ),
                },
              ]}
            />
          </Example>
          <Example
            title="Dialog"
            description="A focused task, with native modal focus containment and Escape dismissal."
            code={examples.dialog}
          >
            <div className="button-row">
              <Button onClick={() => setOpen(true)}>Create workspace</Button>
              {created && (
                <Badge tone="success">Workspace created locally</Badge>
              )}
            </div>
            <Dialog
              open={open}
              onClose={() => setOpen(false)}
              title="Create workspace"
            >
              <p>Try a modal interaction. Nothing is sent or stored.</p>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setCreated(true);
                  setOpen(false);
                }}
              >
                <InputField
                  label="New workspace name"
                  value={workspace}
                  onChange={(event) => setWorkspace(event.target.value)}
                  required
                  minLength={3}
                />
                <div className="button-row">
                  <Button type="submit">Create example</Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Dialog>
          </Example>
          <section className="example" id="tokens">
            <h2>Design tokens</h2>
            <p>A shared vocabulary for color, spacing, typography and shape.</p>
            <div className="swatches">
              {[
                ["Primary", "#284ed8"],
                ["Ink", "#17263a"],
                ["Surface", "#ffffff"],
                ["Success", "#176448"],
              ].map(([label, color]) => (
                <div key={label}>
                  <span style={{ background: color }} />
                  <strong>{label}</strong>
                  <code>{color}</code>
                </div>
              ))}
            </div>
            <p className="token-note">
              System typography · 16px base · 1rem spacing unit · 0.65rem radius
            </p>
          </section>
          <footer className="site-footer">
            Element · An educational component library. Automated accessibility
            checks support, but do not establish, WCAG conformance.
          </footer>
        </main>
      </div>
    </>
  );
}
