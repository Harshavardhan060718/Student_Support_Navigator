import { Bell } from "lucide-react";
import { useState } from "react";
import { formatDate } from "../utils/format";
import { UrgencyBadge } from "./StatusBadge";

const MAX_VISIBLE = 5;

function NotificationMenu({ requests, onOpenRequest }) {
  const [isOpen, setIsOpen] = useState(false);
  const visible = requests.slice(0, MAX_VISIBLE);

  const handleSelect = (id) => {
    setIsOpen(false);
    onOpenRequest(id);
  };

  return (
    <div className="relative" onKeyDown={(event) => event.key === "Escape" && setIsOpen(false)}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`Notifications, ${requests.length} awaiting acknowledgement`}
        className="relative rounded-md border border-ink/10 bg-white p-2 text-ink/70 hover:text-ink"
      >
        <Bell aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
        {requests.length > 0 && (
          <span aria-hidden="true" className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-terracotta" />
        )}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close notifications"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />
          <div className="absolute right-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-md border border-ink/10 bg-white shadow-lg">
            <div className="border-b border-ink/10 px-4 py-3">
              <p className="font-serif text-base text-ink">Awaiting acknowledgement</p>
              <p className="text-xs text-ink/60">{requests.length} request{requests.length === 1 ? "" : "s"}</p>
            </div>

            {visible.length === 0 ? (
              <p className="px-4 py-6 text-center text-sm text-ink/65">You&rsquo;re all caught up.</p>
            ) : (
              <ul className="max-h-80 divide-y divide-ink/10 overflow-y-auto">
                {visible.map((request) => (
                  <li key={request.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(request.id)}
                      className="block w-full px-4 py-3 text-left hover:bg-ivory"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-ink">{request.studentName}</span>
                        <UrgencyBadge urgency={request.urgency} />
                      </div>
                      <p className="mt-0.5 truncate text-xs text-ink/65">{request.subject}</p>
                      <p className="mt-0.5 text-xs tabular-nums text-ink/50">
                        {request.id} · {formatDate(request.submittedAt)}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default NotificationMenu;
