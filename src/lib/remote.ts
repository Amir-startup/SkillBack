"use client";

import { createBrowserSupabase } from "@/lib/supabase/browser";

export async function syncExchange(row: {
  mentor_slug: string;
  mentor_name: string;
  message: string;
  offer_skill: string;
  want_skill: string;
  credit_cost: number;
}) {
  const supabase = createBrowserSupabase();
  if (!supabase) return;
  const { data } = await supabase.auth.getUser();
  if (!data.user) return;
  await supabase.from("exchanges").insert({ ...row, user_id: data.user.id });
}

export async function syncBooking(sessionSlug: string, creditCost: number) {
  const supabase = createBrowserSupabase();
  if (!supabase) return;
  const { data } = await supabase.auth.getUser();
  if (!data.user) return;
  await supabase.from("bookings").insert({
    user_id: data.user.id,
    session_slug: sessionSlug,
    credit_cost: creditCost,
  });
  const { data: profile } = await supabase
    .from("profiles")
    .select("credits")
    .eq("id", data.user.id)
    .maybeSingle();
  if (profile && typeof profile.credits === "number") {
    await supabase
      .from("profiles")
      .update({ credits: Math.max(0, profile.credits - creditCost) })
      .eq("id", data.user.id);
  }
}

export async function syncMessage(mentorSlug: string, body: string) {
  const supabase = createBrowserSupabase();
  if (!supabase) return;
  const { data } = await supabase.auth.getUser();
  if (!data.user) return;
  await supabase.from("messages").insert({
    user_id: data.user.id,
    mentor_slug: mentorSlug,
    body,
    sender: "me",
  });
}
