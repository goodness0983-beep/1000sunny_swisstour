import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: {
    email?: string;
    name?: string;
    phone?: string;
    interested_itinerary?: string;
    path?: string;
    preferred_month?: string;
    party_size?: string;
    trip_days?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "請求格式錯誤" }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "請輸入有效的電子郵件地址" }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase 尚未設定，請聯絡網站管理員" },
      { status: 503 }
    );
  }

  const extra = [
    body.name ? `稱呼：${body.name.trim()}` : null,
    body.phone ? `電話：${body.phone.trim()}` : null,
    body.preferred_month ? `月份：${body.preferred_month}` : null,
    body.party_size ? `人數：${body.party_size}` : null,
    body.trip_days ? `天數：${body.trip_days}` : null,
    body.interested_itinerary ? `行程：${body.interested_itinerary}` : null,
  ]
    .filter(Boolean)
    .join("；");

  const payload = {
    email,
    interested_itinerary: extra || body.interested_itinerary || null,
    source_path: body.path || null,
  };

  const extended = await supabase.from("trip_inquiries").insert({
    ...payload,
    name: body.name?.trim() || null,
    phone: body.phone?.trim() || null,
    preferred_month: body.preferred_month || null,
    party_size: body.party_size || null,
    trip_days: body.trip_days || null,
  });

  if (extended.error) {
    const { error } = await supabase.from("trip_inquiries").insert(payload);
    if (error) {
      return NextResponse.json({ error: "送出失敗，請稍後再試" }, { status: 500 });
    }
  }

  return NextResponse.json({
    ok: true,
    message: "已收到你的資訊！也歡迎直接加 LINE 好友，回覆更快。",
  });
}
