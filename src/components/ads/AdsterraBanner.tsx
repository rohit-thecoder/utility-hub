"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";

const preferenceKey = "quiiktool-adsterra-consent-v1";
const preferenceEvent = "quiiktool-ad-preference";
type Choice = "allow" | "deny" | "unset" | "inactive";
// Set only after confirming the applicable consent requirements for the audience.
const automatic = process.env.NEXT_PUBLIC_ADSTERRA_AUTO_LOAD === "true";
const enabled = process.env.NEXT_PUBLIC_ENABLE_ADSTERRA !== "false" && process.env.NODE_ENV === "production";
const units = {
  desktop: { key: "38e18d5efe3e356399489bb1fa4828da", width: 728, height: 90 },
  rectangle: { key: "b28e1d8f0f445a7f0a2951218d678996", width: 300, height: 250 },
  mobile: { key: "280a1d8936ea518c1c272446ac605c5e", width: 320, height: 50 },
} as const;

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
function useChoice() {
  return useSyncExternalStore(subscribe, snapshot, (): Choice => "deny");
}
export function AdPrivacyChoices() {
  const choice = useChoice();
  if (!enabled || choice === "inactive") return null;
  if (choice === "deny") return <button type="button" className="text-left text-xs text-slate-500 underline" onClick={() => save("unset")}>Advertising preferences</button>;
  return <button type="button" className="text-left text-xs text-slate-500 underline" onClick={() => save("deny")}>Disable optional advertising</button>;
}
export function AdsterraBanner({ rectangle = false, className = "" }: { rectangle?: boolean; className?: string }) {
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
    if (rectangle) return null;
    return <aside className={`rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 ${className}`} aria-label="Advertising preferences">
      <p>Advertising partners may use cookies and device identifiers. <Link href="/privacy-policy" className="underline">Privacy policy</Link>.</p>
      <div className="mt-3 flex flex-wrap gap-3"><button type="button" className="rounded-lg border border-slate-300 px-3 py-2 font-semibold" onClick={() => save("deny")}>Reject optional cookies</button><button type="button" className="rounded-lg bg-blue-700 px-3 py-2 font-semibold text-white" onClick={() => save("allow")}>Accept advertising cookies</button></div>
    </aside>;
  }
  const unit = rectangle ? (width >= 300 ? units.rectangle : null) : width >= 728 ? units.desktop : width >= 320 ? units.mobile : null;
  const html = unit ? `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;overflow:hidden}</style></head><body><script>window.atOptions=${JSON.stringify({key:unit.key,format:"iframe",height:unit.height,width:unit.width,params:{}})};</script><script data-cfasync="false" src="https://bicea.org/22/${unit.key}"></script></body></html>` : "";
  return <aside aria-label="Advertisement" className={`min-w-0 text-center ${className}`}>
    <div ref={container} className="w-full min-w-0">
      {unit && <><p className="mb-2 text-[10px] uppercase tracking-widest text-slate-500">Advertisement</p><iframe key={unit.key} title="Advertisement" sandbox="allow-scripts allow-popups" srcDoc={html} width={unit.width} height={unit.height} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="mx-auto block max-w-full border-0" /></>}
    </div>
  </aside>;
}
