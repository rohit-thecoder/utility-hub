import { AdsterraNative, AdsterraSponsoredLink } from "@/components/ads/AdsterraExtra";
import { AdSlot } from "@/components/ads/AdSlot";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { editorialGuides } from "@/data/editorialGuides";
import { getTool, isToolVisible } from "@/data/toolsRegistry";
import { siteConfig } from "@/config/site";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return editorialGuides.map(({slug})=>({slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
 const slug=(await params).slug;
 const entry=editorialGuides.find(item=>item.slug===slug);
 if(!entry) return {};
 return { title: entry.title, description: entry.description, alternates: { canonical: siteConfig.url + "/guides/" + entry.slug } };
}
export default async function GuidePage({params}: Props) {
 const slug=(await params).slug;
 const guide=editorialGuides.find(item=>item.slug===slug);
 if(!guide) notFound();
 const tools=guide.tools.map(getTool).filter(tool=>tool!==undefined && isToolVisible(tool));
 return <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6"><nav aria-label="Breadcrumb" className="text-sm text-slate-600"><Link href="/">Home</Link> / <Link href="/guides">Guides</Link></nav><article className="prose-tool mt-6"><p className="text-sm font-semibold text-orange-700">QuiikTool practical guide</p><h1 className="font-display mt-3 text-4xl font-extrabold text-slate-950">{guide.title}</h1><p className="mt-4 leading-7 text-slate-600">{guide.description}</p>{guide.sections.map(([heading,body])=><section key={heading} className="mt-9"><h2>{heading}</h2><p className="mt-3 leading-7 text-slate-700">{body}</p></section>)}</article><AdSlot placement="Leaderboard" className="my-8"/><AdsterraNative className="my-8"/><AdsterraSponsoredLink className="my-8"/><section className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-6"><h2 className="text-xl font-bold">Try the workflow</h2><ul className="mt-4 space-y-3">{tools.map(tool=>tool && <li key={tool.slug}><Link className="font-semibold text-blue-800 underline" href={`/tools/${tool.slug}`}>{tool.name}</Link></li>)}</ul></section><p className="mt-8 text-sm text-slate-600">Examples are illustrative, not claims of measured performance. <Link href="/editorial-policy" className="underline">How we prepare guides</Link> · <Link href="/contact" className="underline">Report a correction</Link> · <Link href="/guides" className="underline">All guides</Link></p></div>;
}
