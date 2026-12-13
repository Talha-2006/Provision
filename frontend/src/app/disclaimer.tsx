import { ArrowRight, Scale, X } from "lucide-react";
import type { Ref } from "react";

export function Limitations() {
  return (
    <>
      <p>
        Provision provides general research only. It cannot confirm compliance
        or replace legal, tax, accounting, or employment advice.
      </p>
      <p>
        Answers may be incomplete, outdated, or inaccurate for your
        jurisdiction. Check the cited sources and consult a qualified lawyer or
        accountant before acting on high-risk decisions or deadlines.
      </p>
      <p>
        Using Provision does not create a lawyer-client, accountant-client,
        fiduciary, or other professional relationship.
      </p>
    </>
  );
}

export function Disclaimer({
  dialogRef,
  onAccept,
}: {
  dialogRef: Ref<HTMLDialogElement>;
  onAccept: () => void;
}) {
  return (
    <dialog ref={dialogRef} aria-labelledby="disclaimer-title">
      <form method="dialog">
        <Scale className="accent" size={28} />
        <button className="close" aria-label="Close disclaimer">
          <X size={22} />
        </button>
        <h2 id="disclaimer-title">Before you ask</h2>
        <Limitations />
        <button className="primary" onClick={onAccept}>
          Agree and submit <ArrowRight size={18} />
        </button>
      </form>
    </dialog>
  );
}
