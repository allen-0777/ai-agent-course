import { NextResponse } from "next/server";
import { Resend } from "resend";

export const revalidate = 300; // cache 5 minutes

export async function GET() {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const audienceId = process.env.RESEND_AUDIENCE_ID ?? "";

    if (!apiKey || !audienceId) {
      return NextResponse.json({ count: 0 });
    }

    const resend = new Resend(apiKey);
    const result = await resend.contacts.list({ audienceId });

    const count = result.data?.data?.length ?? 0;
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: 0 });
  }
}
