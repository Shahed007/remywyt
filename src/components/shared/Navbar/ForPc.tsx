/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Drawer, Dropdown } from "antd";
import { MenuOutlined, DownOutlined } from "@ant-design/icons";
import Image from "next/image";
import { usePathname } from "next/navigation"; 
import Script from "next/script";
import Cookies from "js-cookie";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

const navLinks = [
  { label: "Vacancies", href: "/vacancies" },
  { label: "For Employers", href: "/for-employee" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

const languages = [
  { label: "English", value: "en", src: "https://flagcdn.com/h60/us.png" },
  { label: "Arabic", value: "ar", src: "https://flagcdn.com/h60/kw.png" },
  { label: "French", value: "fr", src: "https://flagcdn.com/h60/fr.png" },
  { label: "German", value: "de", src: "https://flagcdn.com/h60/de.png" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");
  const pathname = usePathname(); 

  // Initialize Google Translate
  const handleLangChange = (lang: string) => {
    setSelectedLang(lang);

    // Clear old cookies
    Cookies.remove("googtrans", { path: "/" });

    // Set new cookie
    Cookies.set("googtrans", `/auto/${lang}`, { path: "/" });

    // Apply translation via combo box
    const applyTranslation = () => {
      const combo = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      } else {
        setTimeout(applyTranslation, 200);
      }
    };
    applyTranslation();
  };

  // Load selected language from cookie
  useState(() => {
    const cookie = Cookies.get("googtrans");
    if (cookie) {
      const parts = cookie.split("/");
      setSelectedLang(parts[2] || "en");
    }
  });

  return (
    <header className="w-full fixed top-0 z-50 bg-white shadow-sm">
      {/* Top thin strip */}
      <div className="h-1 w-full bg-zinc-900" />

      {/* Main navbar */}
      <div className="border-b">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-2">
            {/* Logo */}
            <Link href="/" className="justify-self-start">
              <Image src="/images/logo.png" alt="Logo" width={120} height={30} />
            </Link>

            {/* Nav links (desktop) */}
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

            {/* Right: Contact + Translate + Mobile Menu */}
            <div className="flex items-center gap-3 justify-self-end">
              {/* Translate Dropdown */}
              <Dropdown
                menu={{
                  items: languages.map((lang) => ({
                    key: lang.value,
                    label: (
                      <div className="flex items-center gap-2" onClick={() => handleLangChange(lang.value)}>
                        <Image src={lang.src} alt={lang.label} width={24} height={16} />
                        {lang.label}
                      </div>
                    ),
                  })),
                }}
                trigger={["click"]}
              >
                <Button className="flex items-center gap-1">
                  <Image
                    src={languages.find((l) => l.value === selectedLang)?.src || languages[0].src}
                    alt={languages.find((l) => l.value === selectedLang)?.label || "Language"}
                    width={24}
                    height={16}
                  />
                  <span className="hidden sm:inline">{languages.find((l) => l.value === selectedLang)?.label}</span>
                  <DownOutlined />
                </Button>
              </Dropdown>

              {/* Contact CTA */}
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
                <Button aria-label="Open menu" shape="default" className="h-9" onClick={() => setOpen(true)}>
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

      {/* Google Translate Script */}
      <div id="google_translate_element" style={{ display: "none" }} />
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="lazyOnload"
      />
    </header>
  );
}
