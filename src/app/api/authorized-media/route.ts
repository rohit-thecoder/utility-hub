import { NextResponse } from "next/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST() { return NextResponse.json({ error: "This media retrieval service has been retired. Use the platform's official export or download options." }, { status: 410, headers: { "Cache-Control": "no-store" } }); }
