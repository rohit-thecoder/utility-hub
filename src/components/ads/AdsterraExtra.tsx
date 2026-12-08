"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useChoice } from "./AdsterraBanner";

const nativeKey = "d892ab7d47d9b35c7b9cc2934211d5a0";
const nativeId = "container-" + nativeKey;
const smartlink = "https://arwf.org/4/13844efa46982bdc5d8df6ec6a154627";
const globalScripts = [
  { name: "social", enabled: process.env.NEXT_PUBLIC_ENABLE_SOCIAL_BAR !== "false", url: "https://bicea.org/14/65285fc14beee81e21b22605f260347b" },
  { name: "popunder", enabled: process.env.NEXT_PUBLIC_ENABLE_POPUNDER !== "false", url: "https://afders.org/1/80047a8ac4a6ea3373ef5f5734d7ca59" },
] as const;
const loaded = new Set<string>();

function contentRoute(path: string) {
  return path === "/" || /^\/(tools\/[^/]+|category\/[^/]+|guides(?:\/[^/]+)?|all-tools)\/?$/.test(path);
}

export function AdsterraGlobalFormats() {
  const choice = useChoice();
  const pathname = usePathname();
  useEffect(() => {
    if (choice !== "allow" || !contentRoute(pathname)) return;
    // These are sitewide vendor scripts. Do not reload on SPA navigation.
    for (const item of globalScripts) {
      if (!item.enabled || loaded.has(item.name)) continue;
      const script = document.createElement("script");
      script.src = item.url;
      script.async = true;
      script.setAttribute("data-cfasync", "false");
      script.dataset.adsterraFormat = item.name;
      loaded.add(item.name);
      script.onerror = () => { loaded.delete(item.name); script.remove(); };
      document.body.appendChild(script);
    }
  }, [choice, pathname]);
  // Vendor scripts can install persistent listeners; reload on withdrawal.
  useEffect(() => {
    if (choice === "deny" && loaded.size) window.location.reload();
  }, [choice]);
  return null;
}

export function AdsterraNative({ className = "" }: { className?: string }) {
  const choice = useChoice();
  const pathname = usePathname();
  const host = useRef<HTMLDivElement>(null);
  const allowed = choice === "allow" && process.env.NEXT_PUBLIC_ENABLE_NATIVE_ADS !== "false";
  useEffect(() => {
    const element = host.current;
    if (!allowed || !element || document.getElementById(nativeId)) return;
    const mount = document.createElement("div");
    const container = document.createElement("div");
    container.id = nativeId;
    const script = document.createElement("script");
    script.src = "https://bicea.org/21/" + nativeKey;
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    mount.appendChild(container);
    element.appendChild(mount);
    mount.appendChild(script);
    return () => { mount.remove(); };
  }, [allowed, pathname]);
  if (!allowed) return null;
  return <aside aria-label="Advertisement" className={`min-w-0 ${className}`}><p className="mb-2 text-center text-[10px] uppercase tracking-widest text-slate-500">Advertisement</p><div ref={host} className="min-w-0 w-full" /></aside>;
}

export function AdsterraSponsoredLink({ className = "" }: { className?: string }) {
  const choice = useChoice();
  if (choice !== "allow" || process.env.NEXT_PUBLIC_ENABLE_SMARTLINK === "false") return null;
  return <aside aria-label="Sponsored advertisement" className={`rounded-xl border border-slate-200 p-4 text-sm ${className}`}><p className="mb-2 text-[10px] uppercase tracking-widest text-slate-500">Advertisement</p><a href={smartlink} target="_blank" rel="sponsored nofollow noopener noreferrer" className="font-semibold text-blue-700 underline">Visit sponsored offer (external advertisement)</a></aside>;
}
