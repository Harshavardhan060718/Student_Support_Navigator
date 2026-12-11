import { SearchX } from "lucide-react";

function EmptyState({ title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <SearchX aria-hidden="true" className="h-8 w-8 text-mute" />
      <h3 className="mt-4 font-serif text-lg text-ink">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-ink/65">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export default EmptyState;
