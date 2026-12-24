"use client";

import BrandLogos from "./BrandLogos";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import LanguageMenu from "./LanguageMenu";

const navigation = [
  { label: "News & media", path: "/news" },
  { label: "Publications", path: "/publications" },
  { label: "Members", path: "/members" },
  { label: "Photo", path: "/board" },
  { label: "Contact", path: "/contact" },
];

function MembersMenu({
  prefix,
  mobile = false,
  onNavigate,
}: {
  prefix: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const id = useId();
  const pathname = usePathname().replace(/\/$/, "");
  const menu = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div
      ref={menu}
      className={mobile ? "border-b border-white/10" : "relative"}
      onPointerEnter={(event) => {
        if (!mobile && event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (!mobile && event.pointerType === "mouse" && !menu.current?.contains(document.activeElement)) {
          setOpen(false);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={button}
        className={`flex items-center gap-1.5 hover:text-white ${mobile ? "w-full justify-between py-3" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={(event) => {
          const mouse = event.detail > 0 && window.matchMedia("(hover: hover)").matches;
          setOpen((value) => (!mobile && mouse) || !value);
        }}
      >
        Members <span aria-hidden="true" className="text-xs text-white/60">▾</span>
      </button>
      <div
        id={id}
        hidden={!open}
        className={mobile ? "pb-2 pl-3" : "absolute left-0 top-full w-36 pt-2"}
      >
        <div className={mobile ? "" : "rounded-xl border border-white/15 bg-black/95 p-1 shadow-lg"}>
          {[
            { label: "Current", path: "/members" },
            { label: "Alumni", path: "/members/alumni" },
          ].map(({ label, path }) => {
            const href = prefix + path;
            return (
              <Link
                key={path}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className="block rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white aria-[current=page]:text-white"
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  return <Header key={pathname} prefix={pathname === "/en" || pathname.startsWith("/en/") ? "/en" : ""} />;
}

function Header({ prefix }: { prefix: string }) {
  const [open, setOpen] = useState(false);
  const hamburger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setOpen(false);
    hamburger.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur">
        <nav aria-label="Main navigation" className="flex w-full items-center gap-2 px-3 py-3 sm:px-6">
          <BrandLogos header />

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-6">
            <div className="hidden gap-7 text-sm text-white/80 lg:flex">
              {navigation.map(({ label, path }) =>
                path === "/members" ? <MembersMenu key={path} prefix={prefix} /> : (
                  <Link key={path} href={prefix + path} className="hover:text-white">{label}</Link>
                )
              )}
            </div>
            <button
              type="button"
              ref={hamburger}
              onClick={() => setOpen(true)}
              className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/85 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              ☰
            </button>
            <LanguageMenu />
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
        }}>
          <button type="button" tabIndex={-1} className="absolute inset-0 bg-black/80" aria-label="Close menu backdrop" onClick={closeMenu} />
          <div
            className="fixed right-0 top-0 z-[70] flex h-dvh w-[78vw] max-w-[360px] flex-col overflow-y-auto border-l border-white/10 bg-[#0b0b0c] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-6 pb-4 pt-6">
              <span className="text-xs uppercase tracking-[0.3em] text-white/70">Menu</span>
              <button
                type="button"
                ref={closeButton}
                onClick={closeMenu}
                className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/85"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            <div className="mx-6 h-px bg-white/10" />
            <nav aria-label="Mobile menu" className="flex flex-col px-6 py-5 text-white/85">
              {navigation.map(({ label, path }) =>
                path === "/members" ? <MembersMenu key={path} prefix={prefix} mobile onNavigate={closeMenu} /> : (
                  <Link key={path} href={prefix + path} onClick={closeMenu} className="border-b border-white/10 py-3 hover:text-white">
                    {label}
                  </Link>
                )
              )}
            </nav>
            <div className="mt-auto px-6 pb-8 text-xs leading-relaxed text-white/55">
              <div className="mb-4 h-px bg-white/10" />
              AMSE Laboratory <br />
              Changwon National University
            </div>
          </div>
        </div>
      )}
    </>
  );
}
