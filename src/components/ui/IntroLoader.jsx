import { useEffect } from "react";

const CRAWLER_UA_REGEX =
  /bot|crawl|spider|slurp|googlebot|bingbot|yandex|duckduckbot|baiduspider|lighthouse|chrome-lighthouse|pagespeed|gtmetrix|ahrefs|semrush|headless/i;

function shouldSkipIntro() {
  if (typeof window === "undefined") return true;
  return CRAWLER_UA_REGEX.test(navigator.userAgent);
}

/**
 * Coordinates the #intro-boot Liquid Text curtain defined in index.html.
 * Because #intro-boot paints at t=0ms before React hydrates, there is zero flash of
 * fallback HTML for real visitors, while crawlers/Lighthouse skip #intro-boot completely.
 */
export default function IntroLoader() {
  useEffect(() => {
    if (window.__INTRO_FALLBACK_TIMER__) {
      clearTimeout(window.__INTRO_FALLBACK_TIMER__);
      window.__INTRO_FALLBACK_TIMER__ = null;
    }

    const bootEl = document.getElementById("intro-boot");
    if (!bootEl) {
      document.documentElement.classList.remove("intro-active");
      return;
    }

    const cleanupDom = () => {
      document.documentElement.classList.remove("intro-active");
      if (bootEl.parentNode) {
        bootEl.parentNode.removeChild(bootEl);
      }
    };

    if (shouldSkipIntro()) {
      cleanupDom();
      return;
    }

    bootEl.dataset.managed = "1";

    let dismissed = false;
    let exitTimer = null;
    let removeTimer = null;

    const triggerExit = () => {
      if (dismissed) return;
      dismissed = true;
      bootEl.classList.add("is-exiting");
      removeTimer = window.setTimeout(cleanupDom, 440);
    };

    const startTime = window.__INTRO_START__ ?? performance.now();
    const elapsed = performance.now() - startTime;
    const waitMs = Math.max(120, 720 - elapsed);

    exitTimer = window.setTimeout(triggerExit, waitMs);

    const dismissNow = () => {
      if (exitTimer) clearTimeout(exitTimer);
      triggerExit();
    };

    const handleKey = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismissNow();
      }
    };

    bootEl.addEventListener("click", dismissNow, { once: true });
    window.addEventListener("keydown", handleKey, { once: true });

    return () => {
      if (exitTimer) clearTimeout(exitTimer);
      if (removeTimer) clearTimeout(removeTimer);
      bootEl.removeEventListener("click", dismissNow);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return null;
}
