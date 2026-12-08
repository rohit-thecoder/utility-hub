"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const preferenceKey = "quiiktool-adsterra-consent-v1";
const preferenceEvent = "quiiktool-ad-preference";
type Choice = "allow" | "deny" | "unset" | "inactive";
// Set only after confirming the applicable consent requirements for the audience.
const automatic = process.env.NEXT_PUBLIC_ADSTERRA_AUTO_LOAD === "true";
const enabled = process.env.NEXT_PUBLIC_ENABLE_ADSTERRA !== "false" && process.env.NODE_ENV === "production";
const units = {
  desktop: { key: "38e18d5efe3e356399489bb1fa4828da", width: 728, height: 90 },
  rectangle: { key: "b28e1d8f0f445a7f0a2951218d678996", width: 300, height: 250 },
  tablet: { key: "191fdca81185d688e15c90dd15a598cf", width: 468, height: 60 },
  shortRail: { key: "246325a3e62791b05b98d2b6b0df4f06", width: 160, height: 300 },
  tallRail: { key: "544ded3b7c685100326fcfa0a2899dac", width: 160, height: 600 },
  mobile: { key: "280a1d8936ea518c1c272446ac605c5e", width: 320, height: 50 },
} as const;

type AdUnit = (typeof units)[keyof typeof units];
type AdOptions = { key: string; format: string; height: number; width: number; params: Record<string, never> };
type AdWindow = Window & { atOptions?: AdOptions };

// The vendor uses a shared window.atOptions object. Load one script at a
// time so two placements cannot overwrite each other's configuration.
let scriptQueue: Promise<void> = Promise.resolve();

function MountedAd({ unit }: { unit: AdUnit }) {
  const host = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    const mount = document.createElement("div");
    mount.style.width = unit.width + "px";
    mount.style.minHeight = unit.height + "px";
    element.appendChild(mount);
    scriptQueue = scriptQueue.catch(() => undefined).then(() => {
      if (cancelled || !mount.isConnected) return;
      return new Promise<void>((resolve) => {
        const adWindow = window as AdWindow;
        const options: AdOptions = { key: unit.key, format: "iframe", height: unit.height, width: unit.width, params: {} };
        // Assignment creates a configurable property, unlike a global var.
        adWindow.atOptions = options;
        const script = document.createElement("script");
        script.src = "https://bicea.org/22/" + unit.key;
        script.async = true;
        script.setAttribute("data-cfasync", "false");
        const finish = () => {
          script.onload = null;
          script.onerror = null;
          if (adWindow.atOptions === options) delete adWindow.atOptions;
          if (cancelled) mount.remove();
          resolve();
        };
        script.onload = finish;
        script.onerror = finish;
        mount.appendChild(script);
      });
    });
    return () => {
      cancelled = true;
      mount.remove();
    };
  }, [unit, pathname]);
  return <div ref={host} className="mx-auto block max-w-full" style={{ width: unit.width, minHeight: unit.height }} />;
}

function snapshot(): Choice {
  try {
    if (!enabled || !["quiiktool.com", "www.quiiktool.com"].includes(window.location.hostname)) return "inactive";
    const value = localStorage.getItem(preferenceKey);
    return value === "allow" || value === "deny" ? value : automatic ? "allow" : "unset";
  } catch { return "deny"; }
}
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(preferenceEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(preferenceEvent, callback);
  };
}
function save(choice: Choice) {
  try { localStorage.setItem(preferenceKey, choice); } catch { /* Fail closed. */ }
  window.dispatchEvent(new Event(preferenceEvent));
}
export function useChoice() {
  return useSyncExternalStore(subscribe, snapshot, (): Choice => "deny");
}
export function AdPrivacyChoices() {
  const choice = useChoice();
  if (!enabled || choice === "inactive") return null;
  if (choice === "deny") return <button type="button" className="text-left text-xs text-slate-500 underline" onClick={() => save("unset")}>Advertising preferences</button>;
  return <button type="button" className="text-left text-xs text-slate-500 underline" onClick={() => save("deny")}>Disable optional advertising</button>;
}
export function AdsterraBanner({ rectangle = false, rail = false, className = "" }: { rectangle?: boolean; rail?: boolean; className?: string }) {
  const choice = useChoice();
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, [choice]);
  if (!enabled || choice === "deny" || choice === "inactive") return null;
  if (choice === "unset") {
    if (rectangle || rail) return null;
    return <aside className={`rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 ${className}`} aria-label="Advertising preferences">
      <p>Advertising partners may use cookies and device identifiers. <Link href="/privacy-policy" className="underline">Privacy policy</Link>.</p>
      <div className="mt-3 flex flex-wrap gap-3"><button type="button" className="rounded-lg border border-slate-300 px-3 py-2 font-semibold" onClick={() => save("deny")}>Reject optional cookies</button><button type="button" className="rounded-lg bg-blue-700 px-3 py-2 font-semibold text-white" onClick={() => save("allow")}>Accept advertising cookies</button></div>
    </aside>;
  }
  const extraSizes = process.env.NEXT_PUBLIC_ENABLE_EXTRA_BANNERS !== "false";
  const unit = rail ? (extraSizes && width >= 160 ? (width >= 300 ? units.tallRail : units.shortRail) : null) : rectangle ? (width >= 300 ? units.rectangle : extraSizes && width >= 160 ? units.shortRail : null) : width >= 728 ? units.desktop : extraSizes && width >= 468 ? units.tablet : width >= 320 ? units.mobile : width >= 300 ? units.rectangle : null;
  return <aside aria-label="Advertisement" className={`min-w-0 text-center ${className}`}>
    <div ref={container} className="w-full min-w-0">
      {unit && <><p className="mb-2 text-[10px] uppercase tracking-widest text-slate-500">Advertisement</p><MountedAd key={unit.key} unit={unit} /></>}
    </div>
  </aside>;
}
