import { useDispatch, useSelector } from "react-redux"
import { ShoppingCart } from "lucide-react"
import { cartOpened } from "../ui/uiSlice"
import { selectCartCount } from "./cartSlice"

export default function CartBadge() {
  const dispatch = useDispatch()
  const count = useSelector(selectCartCount)
  return (
    <button
      onClick={() => dispatch(cartOpened())}
      aria-label={`Open cart, ${count} items`}
      className="relative flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-extrabold text-[#24213f] shadow-sm ring-1 ring-violet-100 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <ShoppingCart size={19} />
      <span className="hidden sm:inline">My basket</span>
      <span className="grid min-h-6 min-w-6 place-items-center rounded-full bg-[#ff725e] px-1.5 text-xs text-white">
        {count}
      </span>
    </button>
  )
}
