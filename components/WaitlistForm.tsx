"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("已收到！開課時會第一時間通知你。");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "發生錯誤，請稍後再試。");
      }
    } catch {
      setStatus("error");
      setMessage("網路錯誤，請稍後再試。");
    }
  }

  if (status === "success") {
    return (
      <div className="p-6 bg-green-950/30 border border-green-700/40 rounded-2xl text-center">
        <div className="text-3xl mb-3">🎉</div>
        <p className="text-green-400 font-bold text-lg mb-1">成功加入！</p>
        <p className="text-gray-400 text-sm">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="輸入你的 email"
          required
          className="flex-1 bg-white/[0.05] border border-white/20 text-white placeholder-gray-500 px-4 py-3 rounded-xl outline-none focus:border-violet-500 transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
        >
          {status === "loading" ? "送出中..." : "通知我"}
        </button>
      </div>
      {status === "error" && (
        <p className="text-red-400 text-sm text-center">{message}</p>
      )}
      <p className="text-xs text-gray-600 text-center">
        不會發垃圾郵件，隨時可以取消訂閱
      </p>
    </form>
  );
}
