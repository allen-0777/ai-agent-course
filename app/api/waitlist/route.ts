import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Create an audience in Resend dashboard and paste the ID here
const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID ?? "";
const OWNER_EMAIL = process.env.OWNER_EMAIL ?? "";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "請輸入有效的 email" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Email 格式不正確" }, { status: 400 });
    }

    // Add to Resend audience
    if (AUDIENCE_ID) {
      await resend.contacts.create({
        email: email.toLowerCase(),
        audienceId: AUDIENCE_ID,
        unsubscribed: false,
      });
    }

    // Notify owner
    if (OWNER_EMAIL) {
      await resend.emails.send({
        from: "wowscly Course <noreply@wowscly.com>",
        to: OWNER_EMAIL,
        subject: `新等待名單：${email}`,
        text: `有人加入了 AI Agent 課程等待名單：${email}`,
      });
    }

    console.log(`[waitlist] New signup: ${email}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[waitlist] Error:", err);
    return NextResponse.json({ error: "伺服器錯誤" }, { status: 500 });
  }
}
