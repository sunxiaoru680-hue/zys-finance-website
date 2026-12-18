import { NextResponse } from "next/server";
import { assertAuthorizedRequest, getFacebookPublishConfig, findFacebookPostByCanonicalUrl, safeErrorMessage } from "@/lib/facebook-publishing";
import { siteUrl } from "@/components/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const videos = {
  en: {
    title: "Registering a Company in China? Three Questions to Ask First",
    caption: "Before setting up your China company, review its business activity, ownership and first transaction. ZYS Advisory helps coordinate company formation, accounting and compliance. WhatsApp: +86 18055161721. #ChinaBusiness #CompanyRegistration #ZYSAdvisory"
  },
  es: {
    title: "Constituir una empresa en China: tres preguntas antes de empezar",
    caption: "Antes de constituir una empresa en China, revisa la actividad, los socios y las primeras operaciones. ZYS Advisory te ayuda a coordinar la constitución, la contabilidad y el cumplimiento. WhatsApp: +86 18055161721. #NegociosEnChina #CrearEmpresa #ZYSAdvisory"
  }
} as const;

export async function POST(request: Request) {
  const auth = assertAuthorizedRequest(request);
  if (!auth.ok) return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  try {
    const { language, dryRun } = await request.json() as { language?: unknown; dryRun?: unknown };
    if (language !== "en" && language !== "es") return NextResponse.json({ ok: false, error: "Invalid language." }, { status: 400 });
    const config = getFacebookPublishConfig();
    const expected = "1206558919211825";
    if (!config.pageAccessToken) throw new Error("Missing Facebook Page token.");
    const headers = { Authorization: `Bearer ${config.pageAccessToken}` };
    const identity = await fetch(`https://graph.facebook.com/${config.graphApiVersion}/me?fields=id,name`, { headers, cache: "no-store" });
    const page = await identity.json();
    if (!identity.ok || page.id !== expected || config.pageId.trim() !== expected) {
      return NextResponse.json({ ok: false, error: "Official Page identity not verified.", code: page.error?.code }, { status: 409 });
    }
    const asset = `${siteUrl}/videos/zys-china-registration-${language}.mp4`;
    const existing = await findFacebookPostByCanonicalUrl(asset);
    if (existing?.id) return NextResponse.json({ ok: true, status: "already_published", postId: existing.id, url: existing.permalink_url });
    if (dryRun === true) return NextResponse.json({ ok: true, status: "ready", pageId: expected });
    const video = videos[language];
    const body = new URLSearchParams({ file_url: asset, title: video.title, description: `${video.caption}\n${siteUrl}/services/company-registration-in-china\nVideo: ${asset}`, published: "true" });
    const response = await fetch(`https://graph-video.facebook.com/${config.graphApiVersion}/${expected}/videos`, { method: "POST", headers, body });
    const result = await response.json();
    if (!response.ok || !result.id) return NextResponse.json({ ok: false, code: result.error?.code, message: safeErrorMessage(new Error(result.error?.message || "Video upload failed.")) }, { status: 502 });
    return NextResponse.json({ ok: true, status: "accepted", videoId: result.id, url: `https://www.facebook.com/${expected}/videos/${result.id}/` });
  } catch (error) {
    return NextResponse.json({ ok: false, error: safeErrorMessage(error) }, { status: 502 });
  }
}
