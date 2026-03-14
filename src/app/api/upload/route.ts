import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const uint8Array = new Uint8Array(bytes);

    // Generate a unique filename
    const ext = file.name.split(".").pop() || "jpg";
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    // Convert to base64 for AI analysis (edge-compatible, no Node.js Buffer)
    let binary = "";
    for (let i = 0; i < uint8Array.length; i++) {
      binary += String.fromCharCode(uint8Array[i]);
    }
    const base64 = btoa(binary);

    // Try to upload to Cloudflare R2 for persistent storage
    let imageUrl = "";
    try {
      const { env } = await getCloudflareContext({ async: true });
      if (env.IMAGES_BUCKET) {
        const key = `products/${filename}`;
        await env.IMAGES_BUCKET.put(key, uint8Array, {
          httpMetadata: {
            contentType: file.type || "image/jpeg",
          },
        });
        // URL will be served via our images API route
        imageUrl = `/api/images/${key}`;
      }
    } catch (r2Error) {
      // R2 not available (local dev or binding not configured)
      console.warn("R2 upload skipped (not available):", r2Error);
    }

    // If R2 upload failed or not available, use base64 data URL as fallback
    if (!imageUrl) {
      imageUrl = `data:${file.type || "image/jpeg"};base64,${base64}`;
    }

    return NextResponse.json({
      success: true,
      url: imageUrl,
      base64,
      filename,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
