import { useCallback, useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "project", label: "Work" },
  { id: "contact", label: "Contact" },
];

/**
 * Fixed header on the "paper" surface with a hairline bottom border —
 * a page header, not a floating pill. Active section is tracked with
 * IntersectionObserver (scrollspy) rather than guessed from scroll
 * position math, and marked with a single stamp-colored dot, matching
 * the one-accent rule from the design foundation.
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(NAV_ITEMS[0].id);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const topMost = visible.reduce((a, b) =>
          a.boundingClientRect.top <= b.boundingClientRect.top ? a : b
        );
        setActive(topMost.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((event, targetId) => {
    event.preventDefault();
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 MobileL:px-6 tablet:px-10 laptop:px-12">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavigate(e, "home")}
          className="flex items-center gap-2 font-mono text-body font-semibold tracking-tight text-ink"
        >
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center border border-ink text-[10px]"
            aria-hidden="true"
          >
            DS
          </span>
          <span>
            Quietly<span className="text-stamp">.</span>dev
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden tablet:flex tablet:items-center">
          <ul className="flex items-center gap-1 font-mono text-label uppercase tracking-[0.12em]">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavigate(e, item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-1.5 px-3 py-2 transition-colors duration-150 ease-out ${
                      isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span
                      className={`h-1 w-1 rounded-full transition-colors duration-150 ${
                        isActive ? "bg-stamp" : "bg-transparent"
                      }`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <span className="ml-4 hidden items-center gap-1.5 border-l border-line pl-4 font-mono text-label uppercase tracking-[0.12em] text-ink-muted laptop:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-stamp" aria-hidden="true" />
            Open to work
          </span>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="flex h-9 w-9 items-center justify-center border border-ink text-ink tablet:hidden"
        >
          <span className="relative block h-3 w-4" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-all duration-200 ease-out ${
                isOpen ? "top-1/2 -translate-y-1/2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-ink transition-opacity duration-150 ease-out ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-ink transition-all duration-200 ease-out ${
                isOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile nav panel */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-line bg-paper transition-[max-height] duration-300 ease-in-out tablet:hidden ${
          isOpen ? "max-h-96 border-t" : "max-h-0 border-t-0"
        }`}
      >
        <ul className="flex flex-col px-5 py-2 font-mono text-h3 uppercase tracking-tight">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="border-b border-line last:border-b-0">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavigate(e, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between py-3 ${isActive ? "text-stamp" : "text-ink"}`}
                >
                  {item.label}
                  {isActive && <span aria-hidden="true">—</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
