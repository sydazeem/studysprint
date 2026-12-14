import { buttonClasses } from "@/components/styles";

// The self-grade buttons. The ✓ / ✗ marks mean colour is never the only cue.
export function GradeButtons({
  onGrade,
  pending,
}: {
  onGrade: (correct: boolean) => void;
  pending: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => onGrade(false)}
        disabled={pending}
        className={buttonClasses("secondary")}
      >
        <span aria-hidden="true">✗</span> Missed it
      </button>
      <button
        type="button"
        onClick={() => onGrade(true)}
        disabled={pending}
        className={buttonClasses("primary")}
      >
        <span aria-hidden="true">✓</span> Got it
      </button>
    </div>
  );
}
