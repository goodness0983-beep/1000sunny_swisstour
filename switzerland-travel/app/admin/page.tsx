import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "後台登入",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">Admin</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">文章管理後台</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink/65">瑞士旅遊專賣店</p>
      <form className="mt-8 space-y-4" action="/admin/login" method="get">
        <div>
          <label htmlFor="admin-password" className="block text-sm text-ink/70">
            管理密碼
          </label>
          <input
            id="admin-password"
            name="password"
            type="password"
            className="focus-ring mt-2 w-full rounded-sm border border-stone/60 bg-white px-3 py-2.5 text-sm"
          />
        </div>
        <button
          type="submit"
          className="focus-ring rounded-sm bg-rail px-5 py-2.5 text-sm font-semibold text-paper"
        >
          登入
        </button>
      </form>
    </div>
  );
}
