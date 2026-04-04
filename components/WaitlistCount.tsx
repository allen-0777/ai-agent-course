"use client";

import { useEffect, useState } from "react";

export default function WaitlistCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/waitlist/count")
      .then((r) => r.json())
      .then((d) => setCount(d.count))
      .catch(() => setCount(null));
  }, []);

  if (count === null || count === 0) return null;

  return (
    <div className="inline-flex items-center gap-2 bg-green-950/30 border border-green-700/30 text-green-400 text-sm px-4 py-2 rounded-full">
      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
      已有 <span className="font-bold">{count}</span> 人加入等待名單
    </div>
  );
}
