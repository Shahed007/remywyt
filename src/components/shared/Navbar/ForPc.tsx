// Updated Navbar with unified LanguageSelector
"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Drawer } from "antd";
import { MenuOutlined} from "@ant-design/icons";
import Image from "next/image";
import { usePathname } from "next/navigation";
import LanguageSelector from "../GoogleTranslate/LanguageSelector";
// import LanguageSelector from "../GoogleTranslate/LanguageSelector";


const navLinks = [
  { label: "Vacancies", href: "/vacancies" },
  { label: "For Employers", href: "/for-employee" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full fixed top-0 z-50 bg-white shadow-sm">
      {/* Top strip */}
      <div className="h-1 w-full bg-zinc-900" />

      <div className="border-b">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-2">
            {/* Logo */}
            <Link href="/" className="justify-self-start">
              <Image src="/images/logo.png" alt="Logo" width={120} height={30} />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex justify-self-center items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-[14px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      isActive ? "text-[#F4C015]" : "text-zinc-700 hover:text-zinc-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3 justify-self-end">
              {/* Language Selector */}
              <LanguageSelector/>

              {/* Contact */}
              <div className="hidden md:block">
                <Button
                  type="primary"
                  className="h-9 rounded-md px-4 text-[11px] font-semibold uppercase tracking-wide"
                  style={{ backgroundColor: "#F4C015", borderColor: "#F4C015", color: "#0f0f0f" }}
                >
                  <Link href="/contact-us" className="text-[inherit]">Contact Us</Link>
                </Button>
              </div>

              {/* Mobile Menu */}
              <div className="md:hidden">
                <Button aria-label="Open menu" className="h-9" onClick={() => setOpen(true)}>
                  <MenuOutlined />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer placement="right" open={open} onClose={() => setOpen(false)} width={300} title="Menu">
        <div className="grid gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`rounded-md px-2 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                pathname === link.href ? "text-[#F4C015] font-bold" : "text-zinc-800 hover:bg-zinc-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Button
            type="primary"
            block
            className="rounded-md text-sm font-semibold uppercase tracking-wide"
            style={{ backgroundColor: "#F4C015", borderColor: "#F4C015", color: "#0f0f0f", height: 38 }}
            onClick={() => setOpen(false)}
          >
            <Link href="/contact-us" className="text-[inherit]">Contact Us</Link>
          </Button>
        </div>
      </Drawer>
    </header>
  );
}