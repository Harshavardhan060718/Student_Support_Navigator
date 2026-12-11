import { History, Inbox, LayoutDashboard, LogOut, X } from "lucide-react";
import { getInitials } from "../utils/format";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "requests", label: "Incoming Requests", icon: Inbox },
  { id: "history", label: "Activity History", icon: History },
];

function Sidebar({ activePage, onNavigate, staff, onLogout, isOpen, onClose, newRequestCount }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-ink/45 lg:hidden"
        />
      )}

      <aside
        aria-label="Primary"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-ink/10 bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between px-6 pb-6 pt-7">
          <div>
            <span aria-hidden="true" className="mb-3 block h-0.5 w-8 bg-terracotta" />
            <p className="font-serif text-xl font-medium leading-tight text-ink">
              Student Support
              <br />
              Navigator
            </p>
            <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink/60">
              Staff Portal
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-md p-1.5 text-ink/60 hover:bg-ivory lg:hidden"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-3">
          <ul className="space-y-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activePage === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive ? "bg-forest text-ivory" : "text-ink/75 hover:bg-ivory hover:text-ink"
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
                    <span className="flex-1">{label}</span>
                    {id === "requests" && newRequestCount > 0 && (
                      <span
                        className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-xs font-semibold tabular-nums ${
                          isActive ? "bg-ivory text-forest" : "bg-terracotta/20 text-clay"
                        }`}
                      >
                        <span className="sr-only">New: </span>
                        {newRequestCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-ink/10 p-4">
          <div className="flex items-center gap-3 px-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage/40 text-sm font-semibold text-forest">
              {getInitials(staff.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{staff.name}</p>
              <p className="truncate text-xs text-ink/60">{staff.role}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="mt-3 flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-ink/70 hover:bg-ivory hover:text-ink"
          >
            <LogOut aria-hidden="true" className="h-4 w-4" />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
