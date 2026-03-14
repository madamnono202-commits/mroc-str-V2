import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ key: string[] }> }
) {
  try {
    const { key } = await params;
    const objectKey = key.join("/");

    const { env } = await getCloudflareContext({ async: true });
    if (!env.IMAGES_BUCKET) {
      return NextResponse.json({ error: "Storage not configured" }, { status: 503 });
    }

    const object = await env.IMAGES_BUCKET.get(objectKey);
    if (!object) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 });
    }

    const headers = new Headers();
    headers.set("Content-Type", object.httpMetadata?.contentType || "image/jpeg");
    headers.set("Cache-Control", "public, max-age=31536000, immutable");

    return new NextResponse(object.body, { headers });
  } catch (error) {
    console.error("Image serve error:", error);
    return NextResponse.json({ error: "Failed to load image" }, { status: 500 });
  }
}
