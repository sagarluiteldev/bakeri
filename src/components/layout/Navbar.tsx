"use client";

import {
  FocusEvent,
  PointerEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/ui/BrandLogo";
import PillButton from "@/components/ui/PillButton";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const DROPDOWN_COL_ONE = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

const DROPDOWN_COL_TWO = [
  { label: "MENU", href: "/menu" },
  { label: "MENU DETAILS", href: "/menu/berry-bliss" },
  { label: "TEAM", href: "/team" },
  { label: "404", href: "/404" },
];

const DRAWER_LINKS = [...DROPDOWN_COL_ONE, ...DROPDOWN_COL_TWO];

function NavLinkItem({
  label,
  href,
  isActive,
  onClick,
}: {
  label: string;
  href: string;
  isActive: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className="group relative inline-flex w-fit items-center overflow-hidden font-display text-[14px] leading-[1.4] tracking-[0em] text-espresso uppercase select-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-[10px] h-px w-px bg-espresso transition-all duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:left-0 group-hover:w-full group-focus-visible:left-0 group-focus-visible:w-full motion-reduce:transition-none"
      />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { lenis } = useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [pinnedByClick, setPinnedByClick] = useState(false);
  const dropdownWrapperRef = useRef<HTMLDivElement>(null);
  const dropdownId = useId();
  const drawerId = useId();

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setPinnedByClick(false);
  }, [pathname]);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1500px)");
    const handleMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMenuOpen(false);
      } else {
        setDropdownOpen(false);
        setPinnedByClick(false);
      }
    };
    mqDesktop.addEventListener("change", handleMqChange);
    return () => mqDesktop.removeEventListener("change", handleMqChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setPinnedByClick(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
        setPinnedByClick(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [dropdownOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  const handleDropdownPointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType !== "touch" &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setDropdownOpen(true);
    }
  };

  const handleDropdownPointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType !== "touch" &&
      !pinnedByClick &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setDropdownOpen(false);
    }
  };

  const handleDropdownTriggerClick = () => {
    if (dropdownOpen && !pinnedByClick) {
      setPinnedByClick(true);
      return;
    }
    const next = !dropdownOpen;
    setDropdownOpen(next);
    setPinnedByClick(next);
  };

  const handleDropdownBlur = (e: FocusEvent<HTMLDivElement>) => {
    const related = e.relatedTarget as Node | null;
    if (
      related &&
      dropdownWrapperRef.current &&
      !dropdownWrapperRef.current.contains(related)
    ) {
      setDropdownOpen(false);
      setPinnedByClick(false);
    }
  };

  const closeDropdown = () => {
    setDropdownOpen(false);
    setPinnedByClick(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white min-[1500px]:absolute min-[1500px]:bg-transparent min-[1500px]:px-[30px]">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[84px] w-full items-center justify-between px-[20px] py-[20px] min-[810px]:px-[30px] min-[1500px]:h-auto min-[1500px]:max-w-[1400px] min-[1500px]:px-0 min-[1500px]:py-[14px]"
      >
        <Link
          href="/"
          className="relative z-50 flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso"
          onClick={() => setMenuOpen(false)}
        >
          <BrandLogo size="nav" />
        </Link>

        {/* Wide Desktop Nav (>= 1500px) matching Framer Large Menu */}
        <div className="hidden items-center gap-[40px] min-[1500px]:flex">
          <NavLinkItem label="HOME" href="/" isActive={pathname === "/"} />
          <NavLinkItem
            label="ABOUT"
            href="/about"
            isActive={pathname === "/about"}
          />

          <div
            ref={dropdownWrapperRef}
            className="relative"
            onPointerEnter={handleDropdownPointerEnter}
            onPointerLeave={handleDropdownPointerLeave}
            onBlur={handleDropdownBlur}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls={dropdownId}
              onClick={handleDropdownTriggerClick}
              className="inline-flex cursor-pointer items-center gap-[4px] font-display text-[14px] leading-[1.4] tracking-[0em] text-espresso uppercase select-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso"
            >
              <span>ESSENTIALS</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
                className={`h-[14px] w-[14px] shrink-0 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  d="M3 5.5L7 9.5L11 5.5"
                  stroke="#552D24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {dropdownOpen && (
              <div
                id={dropdownId}
                className="absolute top-full left-[calc(50%-272px)] z-50 pt-[14px]"
              >
                <div className="flex w-[520px] flex-row items-start gap-[40px] rounded-[10px] bg-white p-[30px] shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
                  <div className="flex flex-1 flex-col items-start gap-[20px]">
                    {DROPDOWN_COL_ONE.map((item) => (
                      <NavLinkItem
                        key={item.href}
                        label={item.label}
                        href={item.href}
                        isActive={pathname === item.href}
                        onClick={closeDropdown}
                      />
                    ))}
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-[20px]">
                    {DROPDOWN_COL_TWO.map((item) => (
                      <NavLinkItem
                        key={item.href}
                        label={item.label}
                        href={item.href}
                        isActive={pathname === item.href}
                        onClick={closeDropdown}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLinkItem
            label="CONTACT"
            href="/contact"
            isActive={pathname === "/contact"}
          />
        </div>

        <div className="hidden shrink-0 min-[1500px]:block">
          <PillButton label="ORDER NOW" href="/menu" variant="lime" size="md" />
        </div>

        {/* Tablet & Mobile Hamburger Button (< 1500px) */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls={drawerId}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="relative z-50 flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso min-[1500px]:hidden"
        >
          <span
            aria-hidden="true"
            className={`absolute left-1/2 h-[2px] w-[20px] -translate-x-1/2 rounded-[10px] bg-espresso transition-all duration-300 motion-reduce:transition-none ${
              menuOpen
                ? "top-[calc(50%-1px)] rotate-45"
                : "top-[calc(37.5%-1px)]"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute left-1/2 h-[2px] w-[20px] -translate-x-1/2 rounded-[10px] bg-espresso transition-all duration-300 motion-reduce:transition-none ${
              menuOpen
                ? "top-[calc(50%-1px)] -rotate-45"
                : "top-[calc(62.5%-1px)]"
            }`}
          />
        </button>
      </nav>

      {/* Tablet & Mobile Full-Viewport White Drawer (< 1500px) */}
      {menuOpen && (
        <div
          id={drawerId}
          data-lenis-prevent
          className="fixed inset-x-0 top-[84px] bottom-0 z-40 overflow-y-auto bg-white px-[20px] pt-[10px] pb-[120px] min-[810px]:px-[30px] min-[1500px]:hidden"
        >
          <div className="flex flex-col items-start gap-[20px]">
            {DRAWER_LINKS.map((item) => (
              <NavLinkItem
                key={item.href}
                label={item.label}
                href={item.href}
                isActive={pathname === item.href}
                onClick={() => setMenuOpen(false)}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
