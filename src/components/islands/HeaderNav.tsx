import { useEffect, useRef, useState } from "react";
import { LOCALES, type Locale } from "../../lib/i18n";

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface LocaleSwitchItem {
  locale: Locale;
  short: string;
  native: string;
  href: string;
  active: boolean;
}

interface HeaderNavProps {
  homeHref: string;
  contactHref: string;
  navItems: NavItem[];
  localeLinks: LocaleSwitchItem[];
  labels: {
    startProject: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
}

export default function HeaderNav({
  homeHref,
  contactHref,
  navItems,
  localeLinks,
  labels,
}: HeaderNavProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setMenuOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setMenuOpen(false);
      triggerRef.current?.focus();
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#232732] bg-[#0B0C0F]/95 text-[#F4F3EE] backdrop-blur-md">
      <div className="site-wrap flex h-[4.5rem] items-center justify-between gap-4">
        <a
          href={homeHref}
          className="inline-flex min-h-11 items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#F4F3EE]"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="1" y="1" width="26" height="26" rx="3" stroke="#343A4A" strokeWidth="1.5" />
            <path d="M7 20L13.5 7.5H15.8L21 20H18.1L16.9 16.9H11.1L9.9 20H7Z" fill="#F4F3EE" />
            <rect x="19" y="6" width="3.5" height="3.5" fill="#E63E1C" />
          </svg>
          <span>
            AI<span className="font-normal text-[#C8CDD6]">design</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`editorial-link py-2 text-sm font-medium transition-colors ${
                item.active ? "text-[#FFFFFF]" : "text-[#B5BBC6] hover:text-[#FFFFFF]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Trilingual Switcher */}
          <nav
            aria-label={labels.languageLabel}
            className="hidden items-center rounded border border-[#252934] bg-[#14161C] p-0.5 sm:flex"
          >
            {localeLinks.map((loc) => (
              <a
                key={loc.locale}
                href={loc.href}
                hrefLang={loc.locale}
                aria-current={loc.active ? "page" : undefined}
                className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-sm px-2 font-mono text-xs font-medium transition-colors ${
                  loc.active
                    ? "bg-[#E63E1C] text-[#FFFFFF]"
                    : "text-[#A7ADB9] hover:text-[#FFFFFF]"
                }`}
              >
                {loc.short}
              </a>
            ))}
          </nav>

          <a
            href={contactHref}
            className="btn-primary hidden !min-h-10 !px-4 !py-2 !text-sm sm:inline-flex"
          >
            {labels.startProject}
          </a>

          {/* Mobile Menu Trigger */}
          <button
            ref={triggerRef}
            type="button"
            onClick={openDrawer}
            aria-label={labels.openMenu}
            aria-expanded={menuOpen}
            aria-controls="aidesign-mobile-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#2A2F3D] bg-[#14161C] text-[#F4F3EE] lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 5.5H17M3 10H17M3 14.5H17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Native top-layer modal <dialog> mobile drawer */}
      <dialog
        ref={dialogRef}
        id="aidesign-mobile-drawer"
        className="mobile-drawer"
        aria-label={labels.openMenu}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDrawer();
          }
        }}
      >
        <div className="drawer-panel p-6">
          <div className="flex items-center justify-between border-b border-[#252934] pb-5">
            <span className="font-mono text-xs tracking-widest text-[#9BA0AA]">AIDESIGN · UZ</span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label={labels.closeMenu}
              autoFocus
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#2A2F3D] text-[#F4F3EE] hover:border-[#F4F3EE]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeDrawer}
                aria-current={item.active ? "page" : undefined}
                className={`flex min-h-12 items-center justify-between border-b border-[#1A1D26] py-3 font-display text-lg font-medium ${
                  item.active ? "text-[#E63E1C]" : "text-[#F4F3EE]"
                }`}
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="font-mono text-xs text-[#7E8594]">
                  →
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-6">
            <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#9BA0AA]">
              {labels.languageLabel}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {LOCALES.map((code) => {
                const loc = localeLinks.find((l) => l.locale === code);
                if (!loc) return null;
                return (
                  <a
                    key={loc.locale}
                    href={loc.href}
                    hrefLang={loc.locale}
                    onClick={closeDrawer}
                    aria-current={loc.active ? "page" : undefined}
                    className={`flex min-h-11 items-center justify-center rounded border font-mono text-xs font-medium ${
                      loc.active
                        ? "border-[#E63E1C] bg-[#E63E1C] text-[#FFFFFF]"
                        : "border-[#2B303E] bg-[#14161C] text-[#C8CDD6]"
                    }`}
                  >
                    {loc.short}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-auto pt-8">
            <a href={contactHref} onClick={closeDrawer} className="btn-primary w-full">
              {labels.startProject}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
