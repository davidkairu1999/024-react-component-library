import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import "./tokens.css";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "quiet";
  loading?: boolean;
}
export function Button({
  variant = "primary",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`el-button el-button--${variant} ${props.className ?? ""}`}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {children}
      {loading && <span aria-hidden="true"> ···</span>}
    </button>
  );
}
export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(function Input(props, ref) {
  return (
    <input
      {...props}
      ref={ref}
      className={`el-input ${props.className ?? ""}`}
    />
  );
});
export function Field({
  label,
  hint,
  error,
  id,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <div className="el-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="el-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="el-error">
          {error}
        </p>
      )}
    </div>
  );
}
export function InputField({
  label,
  hint,
  error,
  id: provided,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
}) {
  const generated = useId();
  const id = provided ?? generated;
  return (
    <Field label={label} hint={hint} error={error} id={id}>
      <Input
        {...props}
        id={id}
        aria-invalid={!!error}
        aria-describedby={
          [
            hint && `${id}-hint`,
            error && `${id}-error`,
            props["aria-describedby"],
          ]
            .filter(Boolean)
            .join(" ") || undefined
        }
      />
    </Field>
  );
}
export interface SelectOption {
  value: string;
  label: string;
}
export function Select({
  label,
  options,
  id: provided,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: SelectOption[];
}) {
  const generated = useId();
  const id = provided ?? generated;
  return (
    <Field label={label} id={id}>
      <select
        {...props}
        id={id}
        className={`el-input ${props.className ?? ""}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
export function Checkbox({
  label,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string }) {
  return (
    <label className="el-checkbox">
      <input {...props} type="checkbox" />
      {label}
    </label>
  );
}
export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warning";
}) {
  return <span className={`el-badge el-badge--${tone}`}>{children}</span>;
}
export function Card({
  title,
  children,
  footer,
}: {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <article className="el-card">
      <h3>{title}</h3>
      <div>{children}</div>
      {footer && <footer>{footer}</footer>}
    </article>
  );
}
export function Alert({
  title,
  children,
  tone = "info",
}: {
  title: string;
  children: ReactNode;
  tone?: "info" | "error" | "success";
}) {
  return (
    <div
      className={`el-alert el-alert--${tone}`}
      role={tone === "error" ? "alert" : "status"}
    >
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}
export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}
export function Tabs({ label, items }: { label: string; items: TabItem[] }) {
  const group = useId();
  const [selected, setSelected] = useState(items[0]?.id ?? "");
  const active = items.some((item) => item.id === selected)
    ? selected
    : items[0]?.id;
  return (
    <div className="el-tabs">
      <div role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.id}
            id={`${group}-${item.id}-tab`}
            type="button"
            role="tab"
            aria-selected={active === item.id}
            tabIndex={active === item.id ? 0 : -1}
            aria-controls={`${group}-${item.id}-panel`}
            onClick={() => setSelected(item.id)}
            onKeyDown={(event) => {
              let next: number;
              if (event.key === "ArrowRight") next = (index + 1) % items.length;
              else if (event.key === "ArrowLeft")
                next = (index - 1 + items.length) % items.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = items.length - 1;
              else return;
              event.preventDefault();
              const target = items[next];
              setSelected(target.id);
              document.getElementById(`${group}-${target.id}-tab`)?.focus();
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          id={`${group}-${item.id}-panel`}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`${group}-${item.id}-tab`}
          hidden={active !== item.id}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const returnFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const element = dialog.current;
    if (open && element && !element.open) {
      returnFocus.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      element.showModal();
    }
    if (!open && element?.open) {
      element.close();
      returnFocus.current?.focus();
    }
    return () => {
      if (element?.open) {
        element.close();
        returnFocus.current?.focus();
      }
    };
  }, [open]);
  return (
    <dialog
      ref={dialog}
      className="el-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]',
          ),
        ).filter((element) => element.getClientRects().length > 0);
        const first = controls[0],
          last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        }
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
    >
      <header>
        <h2 id={titleId}>{title}</h2>
        <Button
          type="button"
          variant="quiet"
          onClick={onClose}
          aria-label="Close dialog"
        >
          Close
        </Button>
      </header>
      {children}
    </dialog>
  );
}
