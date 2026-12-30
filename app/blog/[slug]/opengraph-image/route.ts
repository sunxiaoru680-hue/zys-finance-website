import { renderBlogShareImage } from "@/components/BlogShareImage";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  return renderBlogShareImage(context);
}
