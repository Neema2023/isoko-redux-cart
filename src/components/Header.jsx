import { MapPin } from "lucide-react"
import CartBadge from "../features/cart/CartBadge"

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-violet-100/80 bg-[#f7f6fc]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 md:px-9">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#24213f] text-xl font-black text-white shadow-lg shadow-violet-200">
            i.
          </span>

          <span>
            <span className="block text-xl font-black tracking-tight text-[#24213f]">
              isoko<span className="text-[#ff725e]">.</span>
            </span>
            <span className="block text-[9px] font-extrabold tracking-[.2em] text-violet-500">
              LOCAL FINDS, GOOD VIBES
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-500 ring-1 ring-violet-100 sm:flex">
          <MapPin size={14} className="text-[#ff725e]" />
          Made for Rwanda
        </div>

        <CartBadge />
      </div>
    </header>
  )
}
