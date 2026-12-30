import { useEffect, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import { ArrowRight, ShoppingBag, X } from "lucide-react"
import { cartClosed } from "../ui/uiSlice"
import { selectCartItems } from "./cartSlice"
import CartItem from "./CartItem"
import CartSummary from "./CartSummary"
import Button from "../../components/Button"

export default function CartDrawer() {
  const dispatch = useDispatch()
  const isOpen = useSelector((state) => state.ui.cartOpen)
  const items = useSelector(selectCartItems)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined
    previousFocusRef.current = document.activeElement
    closeButtonRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === "Escape") dispatch(cartClosed())
    }
    document.addEventListener("keydown", onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocusRef.current?.focus?.()
    }
  }, [isOpen, dispatch])

  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <button
        aria-label="Close basket overlay"
        onClick={() => dispatch(cartClosed())}
        className="absolute inset-0 h-full w-full cursor-default bg-[#17172f]/55 backdrop-blur-[2px]"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-violet-100 px-5 py-5">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-violet-500">
              Your selection
            </p>
            <h2 id="cart-title" className="mt-1 text-xl font-black text-[#24213f]">
              Shopping basket{" "}
              <span className="text-violet-400">
                ({items.reduce((n, item) => n + item.qty, 0)})
              </span>
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            onClick={() => dispatch(cartClosed())}
            aria-label="Close basket"
            className="rounded-xl bg-[#f4f2fa] p-2.5 text-slate-600 hover:bg-violet-100"
          >
            <X size={19} />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-4 grid h-20 w-20 place-items-center rounded-full bg-[#f1effb] text-violet-500">
              <ShoppingBag size={34} />
            </div>
            <h3 className="text-lg font-black text-[#24213f]">Your basket is waiting</h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
              Find something lovely in the market and it will appear here.
            </p>
            <Button variant="secondary" onClick={() => dispatch(cartClosed())} className="mt-5">
              Continue shopping <ArrowRight size={15} />
            </Button>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-5">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <CartSummary />
          </>
        )}
      </aside>
    </div>
  )
}
