import { Menu, Search, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { getInitials } from "../utils/format";
import NotificationMenu from "./NotificationMenu";
import { fieldClass } from "./formStyles";

function Topbar({ title, subtitle, staff, onOpenMenu, onSearch, notificationRequests, onOpenRequest, theme, onToggleTheme }) {
  const [searchText, setSearchText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(searchText);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-ivory px-4 py-3 sm:px-6 lg:px-10 lg:py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation"
          className="rounded-md border border-ink/10 bg-white p-2 text-ink/70 lg:hidden"
        >
          <Menu aria-hidden="true" className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="truncate font-serif text-2xl font-medium leading-tight text-ink">{title}</h1>
          <p className="hidden truncate text-sm text-ink/65 sm:block">{subtitle}</p>
        </div>

        <form
          role="search"
          onSubmit={handleSubmit}
          className="relative order-last w-full md:order-none md:w-72 lg:w-80"
        >
          <label htmlFor="global-search" className="sr-only">
            Search students or request IDs
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
          />
          <input
            id="global-search"
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search students or request IDs"
            className={`${fieldClass} pl-9`}
          />
        </form>

        <NotificationMenu requests={notificationRequests} onOpenRequest={onOpenRequest} />

        <button type="button" onClick={onToggleTheme}
    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    className="rounded-lg border border-ink/10 bg-white p-2 text-ink transition-colors hover:bg-sage/20"
>
   {theme === "dark" ? (
    <Sun className="h-5 w-5" />
   ) : (
      <Moon className="h-5 w-5" />
  )}
  </button>
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-sm font-semibold text-ivory">
            {getInitials(staff.name)}
          </span>
          <div className="hidden min-w-0 xl:block">
            <p className="truncate text-sm font-medium leading-tight text-ink">{staff.name}</p>
            <p className="truncate text-xs text-ink/60">{staff.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
