
// app/page.tsx - 利維坦軍團官網首頁
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-8 sm:p-16 bg-gradient-to-b from-slate-900 to-slate-700 text-white">
      <div className="max-w-5xl w-full">
        <h1 className="text-5xl sm:text-7xl font-bold text-center tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
          利維坦軍團
        </h1>
        <p className="mt-4 text-center text-lg sm:text-xl text-slate-300">
          離線自主 · 影音工業 · 永續產出
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <h2 className="text-2xl font-semibold text-cyan-400">⚡ 核心戰力</h2>
            <ul className="mt-4 space-y-2 text-slate-300">
              <li>• 在地化算力中心 (RTX 5060 Ti)</li>
              <li>• 離線 AI 模型 (DeepSeek, Llava)</li>
              <li>• 自動化影音產出 (太空貓系列)</li>
            </ul>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <h2 className="text-2xl font-semibold text-blue-400">🌐 數位領土</h2>
            <ul className="mt-4 space-y-2 text-slate-300">
              <li>• 掛機生產系統 (24/7 佇列)</li>
              <li>• 完全離線自主 (零 API 依賴)</li>
              <li>• 跨地域節點架構 (部署中)</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 text-center text-slate-400 text-sm border-t border-slate-700 pt-6">
          © 2026 利維坦軍團 · 隸屬於統丞指揮
        </div>
      </div>
    </main>
  );
}
