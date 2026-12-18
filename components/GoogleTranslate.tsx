"use client";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any;
  }
}

const LANGS = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "gu", label: "ગુજરાતી" },
];

function getCurrentLang() {
  const match = document.cookie.match(/googtrans=\/en\/(\w+)/);
  return match ? match[1] : "en";
}

export default function GoogleTranslate() {
  const [current, setCurrent] = useState("en");

  useEffect(() => {
    setCurrent(getCurrentLang());

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,hi,gu",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const changeLang = (lang: string) => {
    setCurrent(lang);

    // Back to English: clear the cookie and reload
    if (lang === "en") {
      const past = "expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      document.cookie = `googtrans=; ${past}`;
      document.cookie = `googtrans=; ${past}; domain=${window.location.hostname}`;
      window.location.reload();
      return;
    }

    const select = document.querySelector(
      ".goog-te-combo"
    ) as HTMLSelectElement | null;

    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event("change"));
    } else {
      // Widget not loaded yet: set cookie and reload
      document.cookie = `googtrans=/en/${lang}; path=/`;
      window.location.reload();
    }
  };

  return (
    <div className="lang-select notranslate" translate="no">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
      </svg>
      <select
        value={current}
        onChange={(e) => changeLang(e.target.value)}
        aria-label="Select language"
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
      {/* Hidden Google widget (required for translation to work) */}
      <div id="google_translate_element" style={{ display: "none" }} />
    </div>
  );
}