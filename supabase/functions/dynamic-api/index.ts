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

    const slug = req.method === "GET"
      ? new URL(req.url).searchParams.get("slug")
      : (await req.json()).slug;

    if (!validSlug(slug)) return reply({ error: "Invalid gift slug" }, 400);

    if (req.method === "PATCH") {
      const body = await req.clone().json().catch(() => ({}));
      if (!body.content || typeof body.content !== "object" || Array.isArray(body.content)) {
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
      return reply({ success: true, gift: data });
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
