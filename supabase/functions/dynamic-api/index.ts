import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
};

const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: corsHeaders });

function validSlug(value: unknown): value is string {
  return typeof value === "string" && /^[a-zA-Z0-9_-]{8,100}$/.test(value);
}

function requiredEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing server secret: ${name}`);
  return value;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (!["GET", "POST", "PATCH"].includes(req.method)) {
    return reply({ error: "Method not allowed" }, 405);
  }

  try {
    const supabase = createClient(
      requiredEnv("SUPABASE_URL"),
      requiredEnv("SUPABASE_SERVICE_ROLE_KEY"),
      { auth: { persistSession: false, autoRefreshToken: false } },
    );

    if (req.method === "POST") {
      const body = await req.json();
      if (typeof body?.template !== "string" || !body.template.trim()) {
        return reply({ error: "A template is required" }, 400);
      }
      if (!body.content || typeof body.content !== "object" || Array.isArray(body.content)) {
        return reply({ error: "Gift content must be an object" }, 400);
      }

      const { data, error } = await supabase
        .from("gifts")
        .insert({ template: body.template, content: body.content })
        .select("id, slug, created_at")
        .single();

      if (error) {
        console.error("GIFT_CREATE_FAILED", error.message);
        return reply({ error: "Could not create gift" }, 500);
      }
      return reply({ success: true, gift: data }, 201);
    }

    const body = req.method === "PATCH" ? await req.json() : null;
    const slug = req.method === "GET"
      ? new URL(req.url).searchParams.get("slug")
      : body?.slug;

    if (!validSlug(slug)) return reply({ error: "Invalid gift slug" }, 400);

    if (req.method === "PATCH") {
      if (!body?.content || typeof body.content !== "object" || Array.isArray(body.content)) {
        return reply({ error: "Gift content must be an object" }, 400);
      }
      const { data, error } = await supabase
        .from("gifts")
        .update({ content: body.content })
        .eq("slug", slug)
        .select("id, slug, created_at")
        .maybeSingle();

      if (error) {
        console.error("GIFT_UPDATE_FAILED", error.message);
        return reply({ error: "Could not update gift" }, 500);
      }
      if (!data) return reply({ error: "Gift not found" }, 404);
      // Resolve private media paths into short-lived signed URLs for the viewer.
    const storagePaths = new Set<string>();
    const collectPaths = (value: unknown) => {
      if (typeof value === "string" && value.startsWith("storage://")) {
        storagePaths.add(value.slice("storage://".length));
      } else if (Array.isArray(value)) {
        value.forEach(collectPaths);
      } else if (value && typeof value === "object") {
        Object.values(value as Record<string, unknown>).forEach(collectPaths);
      }
    };
    collectPaths(data.content);

    const signedUrlByPath = new Map<string, string>();
    if (storagePaths.size) {
      const paths = [...storagePaths];
      const { data: signed, error: signedError } = await supabase.storage
        .from("gift-media")
        .createSignedUrls(paths, 60 * 60);
      if (signedError) {
        console.error("GIFT_MEDIA_SIGN_FAILED", signedError.message);
        return reply({ error: "Could not prepare gift media" }, 500);
      }
      signed?.forEach((item, index) => {
        if (item.signedUrl) signedUrlByPath.set(paths[index], item.signedUrl);
      });
    }

    const resolveMedia = (value: unknown): unknown => {
      if (typeof value === "string" && value.startsWith("storage://")) {
        return signedUrlByPath.get(value.slice("storage://".length)) || "";
      }
      if (Array.isArray(value)) return value.map(resolveMedia);
      if (value && typeof value === "object") {
        return Object.fromEntries(
          Object.entries(value as Record<string, unknown>).map(([key, child]) => [key, resolveMedia(child)]),
        );
      }
      return value;
    };

    return reply({ success: true, gift: { ...data, content: resolveMedia(data.content) } });
    }

    const { data, error } = await supabase
      .from("gifts")
      .select("id, slug, template, content, created_at")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      console.error("GIFT_READ_FAILED", error.message);
      return reply({ error: "Could not load gift" }, 500);
    }
    if (!data) return reply({ error: "Gift not found" }, 404);

    return reply({ success: true, gift: data });
  } catch (error) {
    console.error("DYNAMIC_API_FAILED", error);
    return reply({ error: "Request failed" }, 400);
  }
});
