// Shared Tailwind class strings, so buttons, links and inputs look the same everywhere.
// Buttons and inputs are at least 48px tall: comfortable tap targets on a phone.

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const buttonVariants = {
  primary: "bg-accent text-white hover:bg-accent-strong",
  secondary: "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
  // Destructive actions: an outline to start one, solid red to confirm it.
  dangerOutline: "border border-danger/40 bg-surface text-danger hover:bg-danger/5",
  danger: "bg-danger text-white hover:bg-danger/90",
  // For a non-link look-alike of a button that can't be used yet.
  disabled: "cursor-not-allowed bg-line text-muted",
} as const;

export function buttonClasses(variant: keyof typeof buttonVariants = "primary"): string {
  return `${buttonBase} ${buttonVariants[variant]}`;
}

// text-base (16px) stops iPhone Safari from zooming in when an input is focused.
export const inputClasses =
  "min-h-12 w-full rounded-xl border border-line bg-surface px-4 text-base text-ink " +
  "focus:border-accent focus:outline-2 focus:outline-accent/30 aria-invalid:border-danger";

export const linkClasses = "font-medium text-accent underline-offset-4 hover:underline";

export const errorClasses = "text-sm text-danger";
