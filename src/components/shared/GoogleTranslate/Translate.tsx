/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const LANGUAGES = [
  { code: "en", label: "English", flag: "/flags/en.png" },
  { code: "nl", label: "Dutch", flag: "/flags/nl.png" },
  { code: "de", label: "German", flag: "/flags/de.png" },
  { code: "fr", label: "French", flag: "/flags/fr.png" },
];

export default function GoogleTranslate() {
  const [selected, setSelected] = useState("en");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("selectedLanguage");
    if (savedLang) setSelected(savedLang);

    // Load Google Translate script
    const script = document.createElement("script");
    script.src =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);

    // Callback for Google Translate
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: LANGUAGES.map((l) => l.code).join(","),
          autoDisplay: false,
        },
        "google_translate_element"
      );
      setLoaded(true);
    };
  }, []);

  const changeLanguage = (code: string) => {
    const trySelect = () => {
      const select = document.querySelector(".goog-te-combo") as HTMLSelectElement;
      if (select) {
        select.value = code;
        select.dispatchEvent(new Event("change"));
        localStorage.setItem("selectedLanguage", code);
        setSelected(code);
      } else {
        // Retry until the select exists
        setTimeout(trySelect, 100);
      }
    };

    if (loaded) trySelect();
  };

  return (
    <>
      <div id="google_translate_element" className="hidden"></div>

      <div className="relative group">
        <button className="flex items-center gap-2 px-3 py-1.5 border border-zinc-300 rounded-md bg-white shadow-sm hover:bg-zinc-100 transition-all duration-200 cursor-pointer w-40">
          <Image
            src={LANGUAGES.find((l) => l.code === selected)?.flag || ""}
            alt=""
            width={20}
            height={20}
            className="rounded-sm"
          />
          <span className="text-sm font-medium text-zinc-700">
            {LANGUAGES.find((l) => l.code === selected)?.label}
          </span>
        </button>

        <div className="absolute left-0 mt-1 w-40 bg-white border border-zinc-200 rounded-md shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          {LANGUAGES.map((lang) => (
            <div
              key={lang.code}
              className="flex items-center gap-2 px-3 py-2 hover:bg-zinc-100 cursor-pointer text-sm text-zinc-700"
              onClick={() => changeLanguage(lang.code)}
            >
              <Image src={lang.flag} alt={lang.label} width={20} height={20} className="rounded-sm" />
              {lang.label}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
// modify
