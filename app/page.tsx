import WaitlistCount from "@/components/WaitlistCount";

const curriculum = [
  {
    module: "模組 1",
    title: "AI Agent 是什麼？為什麼現在是時機？",
    lessons: [
      "AI Agent vs 傳統 AI 有什麼不同",
      "真實案例拆解：這些人怎麼用 Agent 賺錢",
      "你的第一個 Agent 能做什麼",
    ],
  },
  {
    module: "模組 2",
    title: "核心工具實戰：Cursor + Claude API + GitHub Actions",
    lessons: [
      "Cursor 完整教學：用 AI 幫你寫程式，你只需要說清楚要做什麼",
      "串接 Claude API：讓 AI 真正動起來",
      "GitHub Actions：讓你的工具自動定時執行，完全免費",
    ],
  },
  {
    module: "模組 3",
    title: "打造你的第一個自動化產品",
    lessons: [
      "自動發文系統（Instagram / Threads）",
      "自動蒐集資訊 + 整理成報告",
      "Telegram Bot：你的 AI 私人助理",
    ],
  },
  {
    module: "模組 4",
    title: "進階：Multi-Agent 架構與 MCP 整合",
    lessons: [
      "什麼是 Multi-Agent？怎麼讓 Agent 互相協作",
      "MCP 協議：讓 AI 控制你的工具",
      "真實產品案例完整拆解",
    ],
  },
  {
    module: "模組 5",
    title: "上架你的第一個 AI 產品",
    lessons: [
      "從 idea 到 landing page（1天完成）",
      "定價策略與早鳥策略",
      "用 AI 做客服、做行銷",
    ],
  },
];

const faqs = [
  {
    q: "我需要有程式基礎嗎？",
    a: "完全不需要。這門課用 Cursor 讓 AI 幫你寫程式，你只需要說清楚想做什麼。從安裝工具到做出產品，每一步都有示範。",
  },
  {
    q: "學完能做出什麼？",
    a: "你會做出至少一個完整的自動化產品，例如自動發文系統、Telegram AI 助理、或自動化資料收集工具。",
  },
  {
    q: "課程會更新嗎？",
    a: "會。AI 工具演進很快，課程內容會持續更新，一次購買終身存取。",
  },
  {
    q: "有問題可以問嗎？",
    a: "購買後加入專屬社群，可以直接問講師，也能和同學交流。",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/60 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-white tracking-tight">wowscly</span>
          <a
            href="https://wowscly.gumroad.com/l/oyapzv" target="_blank" rel="noopener noreferrer"
            className="text-sm bg-violet-600 hover:bg-violet-500 text-white px-4 py-1.5 rounded-full transition-colors"
          >
            搶先預購
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-violet-950/60 border border-violet-700/40 text-violet-300 text-sm px-4 py-1.5 rounded-full mb-8">
            <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
            限時早鳥 · 前 50 名 NT$490
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
            AI Agent 實戰：
            <br />
            從零打造你的
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              第一個 AI 產品
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            完全不會寫程式也沒關係。用 Cursor + Claude API
            讓 AI 幫你寫程式、自動執行，學完直接交付你的第一個 AI 產品。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="https://wowscly.gumroad.com/l/oyapzv" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all"
            >
              立即搶購早鳥 NT$490 →
            </a>
            <a
              href="#curriculum"
              className="inline-flex items-center justify-center text-gray-400 hover:text-white px-8 py-4 rounded-xl border border-white/10 hover:border-white/30 transition-colors"
            >
              看課程大綱
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 mb-8">
            <span>✓ 零程式基礎可上手</span>
            <span>✓ 5 大模組 · 25+ 節課</span>
            <span>✓ 終身存取</span>
            <span>✓ 專屬社群</span>
          </div>

          <WaitlistCount />
        </div>
      </section>

      {/* Demo Preview */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
            學完長這樣
          </h2>
          <p className="text-center text-gray-500 mb-12">真實跑起來的作品，不是 demo</p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
              <div className="h-48 bg-gradient-to-br from-violet-900/40 to-blue-900/40 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="text-4xl mb-3">🤖</div>
                  <div className="text-sm text-violet-300 font-mono bg-black/40 rounded-lg p-3 text-left">
                    <div className="text-gray-500 mb-1"># Telegram Bot</div>
                    <div>每天 7:00 自動</div>
                    <div>發送市場報告</div>
                    <div className="text-green-400 mt-1">✓ 已運行 30 天</div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold mb-1">Telegram AI 助理</h3>
                <p className="text-gray-500 text-sm">每天自動發市場報告、回答問題，完全無人值守</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
              <div className="h-48 bg-gradient-to-br from-pink-900/40 to-violet-900/40 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="text-4xl mb-3">📱</div>
                  <div className="text-sm text-pink-300 font-mono bg-black/40 rounded-lg p-3 text-left">
                    <div className="text-gray-500 mb-1"># IG 自動發文</div>
                    <div>選題 → 寫文</div>
                    <div>→ 排程 → 發布</div>
                    <div className="text-green-400 mt-1">✓ 全程自動</div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold mb-1">社群自動發文系統</h3>
                <p className="text-gray-500 text-sm">IG / Threads 選題、生成文案、排程發布，一條龍自動化</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
              <div className="h-48 bg-gradient-to-br from-blue-900/40 to-cyan-900/40 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="text-4xl mb-3">📊</div>
                  <div className="text-sm text-blue-300 font-mono bg-black/40 rounded-lg p-3 text-left">
                    <div className="text-gray-500 mb-1"># 資料蒐集 Agent</div>
                    <div>抓取 → 分析</div>
                    <div>→ 整理報告</div>
                    <div className="text-green-400 mt-1">✓ 省 3hr/天</div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold mb-1">自動化資料工具</h3>
                <p className="text-gray-500 text-sm">自動抓取競品資訊、整理成報告，每天省下 3 小時重複工作</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-20 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            你是不是有這些困擾？
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "每天重複做一樣的事，但不知道怎麼自動化",
              "看了很多 AI 教學，但不知道怎麼「串起來」",
              "想做出自己的 AI 產品，但完全不會寫程式",
              "用 ChatGPT 只會聊天，不知道怎麼讓它真正幫你工作賺錢",
            ].map((pain, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 bg-red-950/20 border border-red-900/30 rounded-xl"
              >
                <span className="text-red-400 mt-0.5 text-lg">×</span>
                <p className="text-gray-300">{pain}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 mt-10 text-lg">
            這門課就是為了解決這些問題而設計的。
          </p>
        </div>
      </section>

      {/* What you'll get */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
            學完你可以做到這些
          </h2>
          <p className="text-center text-gray-500 mb-12">不是理論，是可以交出去的東西</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🤖",
                title: "Telegram AI 助理",
                desc: "打造你的 AI 私人助理，自動回答、自動蒐集資訊、自動彙報",
              },
              {
                icon: "📱",
                title: "自動發文系統",
                desc: "IG / Threads 自動排程發文，內容生成到發布全自動",
              },
              {
                icon: "📊",
                title: "自動化資料工具",
                desc: "自動抓取資訊、整理成報告，省掉每天的重複工作",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 bg-white/[0.03] border border-white/10 rounded-2xl hover:border-violet-700/50 transition-colors"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section
        id="curriculum"
        className="py-20 px-6 bg-white/[0.02] border-y border-white/5"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
            課程大綱
          </h2>
          <p className="text-center text-gray-500 mb-12">5 大模組，從概念到實際產品</p>
          <div className="space-y-4">
            {curriculum.map((mod, i) => (
              <div
                key={i}
                className="p-6 bg-white/[0.03] border border-white/10 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold bg-violet-900/50 text-violet-300 px-2.5 py-1 rounded-full">
                    {mod.module}
                  </span>
                  <h3 className="font-bold text-lg">{mod.title}</h3>
                </div>
                <ul className="space-y-2">
                  {mod.lessons.map((lesson, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-gray-400 text-sm"
                    >
                      <span className="text-violet-500 mt-0.5">▸</span>
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructor */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-12">講師介紹</h2>
          <div className="p-8 bg-white/[0.03] border border-white/10 rounded-2xl">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 mx-auto mb-6 flex items-center justify-center text-3xl font-black">
              W
            </div>
            <h3 className="text-xl font-bold mb-2">wowscly</h3>
            <p className="text-violet-400 text-sm mb-4">AI 自動化實踐者</p>
            <p className="text-gray-400 leading-relaxed text-sm">
              實際用 AI Agent 打造多套自動化工作流程，包含社群自動發文系統、Telegram AI
              助理、市場監控工具。分享的都是真正跑起來的東西，不是理論。
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">課程定價</h2>
          <p className="text-gray-500 mb-10">前 50 名限時早鳥，之後漲價</p>
          <div className="p-8 bg-white/[0.03] border border-violet-700/30 rounded-2xl">
            <div className="mb-2">
              <span className="line-through text-gray-600 text-lg">NT$4,900</span>
            </div>
            <div className="text-5xl font-black mb-2">
              NT$
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                490
              </span>
            </div>
            <p className="text-violet-400 text-sm mb-8">前 50 名早鳥限定 · 額滿漲價</p>
            <ul className="text-left space-y-3 mb-8 text-sm text-gray-400">
              {[
                "5 大模組，25+ 節課",
                "完整實戰演練素材",
                "終身存取 + 持續更新",
                "專屬學員社群",
                "直接問講師",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-violet-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="https://wowscly.gumroad.com/l/oyapzv" target="_blank" rel="noopener noreferrer"
              className="block w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-4 rounded-xl transition-colors text-center"
            >
              立即搶購早鳥價 NT$490 →
            </a>
            <p className="text-xs text-gray-600 mt-4">前 50 名限定，額滿自動漲價</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">常見問題</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-6 bg-white/[0.03] border border-white/10 rounded-xl"
              >
                <h3 className="font-bold mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buy CTA */}
      <section
        id="buy"
        className="py-24 px-6 border-t border-white/5"
        style={{
          background: "linear-gradient(to bottom, rgba(91,33,182,0.1), transparent)",
        }}
      >
        <div className="max-w-lg mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-violet-950/60 border border-violet-700/40 text-violet-300 text-sm px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
            前 50 名限定早鳥價
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">立即加入，今天開始學</h2>
          <p className="text-gray-400 mb-8">
            早鳥價 NT$490，額滿自動漲回 NT$4,900
          </p>
          <a
            href="https://wowscly.gumroad.com/l/oyapzv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-5 rounded-xl text-xl transition-all mb-4"
          >
            立即搶購早鳥價 NT$490 →
          </a>
          <p className="text-xs text-gray-600">透過 Gumroad 付款 · 安全加密 · 即買即用</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5 text-center text-gray-600 text-sm">
        <p>© 2026 wowscly · AI Agent 實戰課程</p>
      </footer>
    </main>
  );
}
