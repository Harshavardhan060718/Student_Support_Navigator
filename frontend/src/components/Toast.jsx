import { CheckCircle2 } from "lucide-react";

function Toast({ message }) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
      {message && (
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-md bg-ink px-4 py-3 text-sm text-ivory shadow-lg">
          <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-sage" />
          {message}
        </div>
      )}
    </div>
  );
}

export default Toast;
