import type { VercelRequest, VercelResponse } from "@vercel/node";

export const config = { api: { bodyParser: false } };

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.IMGBB_API;
  if (!apiKey) {
    return res.status(500).json({ error: "IMGBB_API is missing. Add it in Vercel Environment Variables." });
  }

  try {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    const raw = Buffer.concat(chunks);
    const contentType = req.headers["content-type"] || "";
    const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
    if (!boundaryMatch) return res.status(400).json({ error: "Invalid multipart upload." });

    const boundary = boundaryMatch[1] || boundaryMatch[2];
    const body = raw.toString("latin1");
    const parts = body.split(`--${boundary}`);
    let imageBase64 = "";
    let imageName = "edina-memory.jpg";

    for (const part of parts) {
      if (!part.includes('name="image"')) continue;
      const headerEnd = part.indexOf("\r\n\r\n");
      if (headerEnd < 0) continue;
      const headers = part.slice(0, headerEnd);
      const disposition = headers.match(/filename="([^"]+)"/i);
      if (disposition?.[1]) imageName = disposition[1].replace(/[^\w.\-]/g, "_");
      let payload = part.slice(headerEnd + 4);
      payload = payload.replace(/\r\n$/, "").replace(/--$/, "");
      imageBase64 = Buffer.from(payload, "latin1").toString("base64");
      break;
    }

    if (!imageBase64) return res.status(400).json({ error: "No image file was received." });
    if (raw.length > 4 * 1024 * 1024) return res.status(413).json({ error: "Image is too large. Use an image under 4 MB." });

    const form = new URLSearchParams();
    form.set("image", imageBase64);
    form.set("name", imageName);

    const upstream = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form
    });
    const result = await upstream.json();
    if (!upstream.ok || !result?.success) {
      return res.status(502).json({ error: result?.error?.message || "ImgBB upload failed." });
    }

    return res.status(200).json({
      success: true,
      image: {
        id: result.data.id,
        url: result.data.url,
        display_url: result.data.display_url,
        thumb: result.data.thumb?.url,
        delete_url: result.data.delete_url
      }
    });
  } catch {
    return res.status(500).json({ error: "Upload failed unexpectedly. Please try again." });
  }
}