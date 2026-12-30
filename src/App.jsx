import { ArrowDown, ArrowUpRight, Heart, ShieldCheck, Sparkles } from "lucide-react"
import Header from "./components/Header"
import ProductGrid from "./features/products/ProductGrid"
import CartDrawer from "./features/cart/CartDrawer"

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-[#f7f6fc] text-[#24213f]">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 pb-16 pt-7 md:px-9 md:pt-10">
        <section className="relative mb-10 overflow-hidden rounded-[2rem] bg-[#24213f] px-6 py-9 text-white shadow-xl shadow-violet-200 md:px-12 md:py-14">
          <div className="pointer-events-none absolute -right-10 -top-24 h-80 w-80 rounded-full border-[48px] border-violet-400/15" />
          <div className="pointer-events-none absolute -bottom-28 right-48 h-64 w-64 rounded-full bg-[#ff725e]/20 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.18em] text-violet-200">
              <Sparkles size={13} /> The neighbourhood market
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
              Good things.
              <br />
              <span className="text-[#ff9b8c]">Fair prices.</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-violet-100/80 md:text-base">
              A little market for everyday favourites. Browse the shelves, fill your basket, and
              make room for something good.
            </p>
            <a
              href="#market"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#ff725e] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-[#ff8978]"
            >
              Explore the market <ArrowDown size={16} />
            </a>
          </div>
          <div className="absolute bottom-7 right-8 hidden rotate-[-8deg] rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md lg:block">
            <div className="grid h-24 w-24 place-items-center rounded-2xl bg-[#ff9b8c] text-5xl">
              🛍️
            </div>
            <p className="mt-3 text-center text-xs font-extrabold tracking-wide">
              A basket full of joy
            </p>
          </div>
        </section>
        <section id="market">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-violet-500">
                Fresh from the shelves
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                Explore groceries
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Pick your favourites and add them to your basket.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-500 ring-1 ring-violet-100">
              <ShieldCheck size={15} className="text-emerald-500" /> Secure demo checkout
            </div>
          </div>
          <ProductGrid />
        </section>
        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-violet-100 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>© 2026 Isoko Market. Built for learning, made with care.</p>
          <p className="flex items-center gap-1">
            A small market with <Heart size={12} className="fill-[#ff725e] text-[#ff725e]" /> in
            Rwanda <ArrowUpRight size={12} />
          </p>
        </footer>
      </main>
      <CartDrawer />
    </div>
  )
}
