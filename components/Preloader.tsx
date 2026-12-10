
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let pageLoaded = document.readyState === "complete";
    let minimumTimePassed = false;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const checkLoading = () => {
      if (pageLoaded && minimumTimePassed) {
        setFadeOut(true);

        hideTimer = setTimeout(() => {
          setLoading(false);
        }, 500);
      }
    };

    const hideLoader = () => {
      pageLoaded = true;
      checkLoading();
    };

    const timer = setTimeout(() => {
      minimumTimePassed = true;
      checkLoading();
    }, 1500);

    if (!pageLoaded) {
      window.addEventListener("load", hideLoader);
    }

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
      window.removeEventListener("load", hideLoader);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className={`preloader ${fadeOut ? "preloader-hide" : ""}`}>
      <div className="loader-content">

        <div className="logo-animation">

          {/* Outer rotating circle */}
          <div className="logo-circle"></div>

          {/* Inner rotating circle */}
          <div className="logo-circle-inner"></div>

          {/* Center logo */}
          <Image
            src="/logo.png"
            alt="SDM Mobile Logo"
            width={250}
            height={140}
            priority
            className="loader-logo"
          />

        </div>

        <p className="loading-text">
          Please Wait ...
        </p>

        {/* Loading progress */}
        <div className="loader-bar">
          <div className="loader-progress"></div>
        </div>

      </div>
    </div>
  );
}
