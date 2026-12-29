import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const allowedTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "audio/mpeg": "mp3",
  "audio/mp4": "m4a",
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/aac": "aac",
  "audio/x-m4a": "m4a",
  "image/avif": "avif",
};

const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: corsHeaders });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "POST required" }, 405);

  try {
    const form = await req.formData();
    const slug = form.get("slug");
    const file = form.get("file");

    if (typeof slug !== "string" || !/^[a-zA-Z0-9_-]{8,100}$/.test(slug)) {
      return reply({ error: "Invalid gift slug" }, 400);
    }
    if (!(file instanceof File) || file.size === 0) {
      return reply({ error: "A file is required" }, 400);
    }
    if (file.size > 10 * 1024 * 1024) {
      return reply({ error: "File is too large. Maximum is 10 MB." }, 413);
    }

    const extension = allowedTypes[file.type];
    if (!extension) return reply({ error: "Unsupported file type" }, 415);

    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return reply({ error: "Server configuration missing" }, 500);

    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: gift, error: giftError } = await supabase
      .from("gifts")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();

    if (giftError || !gift) return reply({ error: "Gift not found" }, 404);

    const path = `${slug}/${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from("gift-media")
      .upload(path, file, { contentType: file.type, upsert: false });

    if (uploadError) {
      console.error("UPLOAD_FAILED", uploadError.message);
      return reply({ error: "Upload failed" }, 500);
    }

    return reply({ success: true, path, contentType: file.type, size: file.size }, 201);
  } catch (error) {
    console.error("UPLOAD_REQUEST_FAILED", error);
    return reply({ error: "Invalid upload request" }, 400);
  }
});
