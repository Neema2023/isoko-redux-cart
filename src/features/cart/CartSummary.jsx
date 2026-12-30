import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { BadgePercent, Check, Ticket, Truck } from "lucide-react"
import Button from "../../components/Button"
import { formatRwf } from "../../components/formatCurrency"
import {
  cartCleared,
  couponRemoved,
  couponSubmitted,
  selectDeliveryFee,
  selectDiscount,
  selectSubtotal,
  selectTotal,
} from "./cartSlice"

export default function CartSummary() {
  const dispatch = useDispatch()
  const [code, setCode] = useState("")
  const coupon = useSelector((state) => state.cart.coupon)
  const couponError = useSelector((state) => state.cart.couponError)
  const subtotal = useSelector(selectSubtotal)
  const discount = useSelector(selectDiscount)
  const delivery = useSelector(selectDeliveryFee)
  const total = useSelector(selectTotal)
  function applyCoupon(event) {
    event.preventDefault()
    dispatch(couponSubmitted(code))
  }
  return (
    <div className="border-t border-violet-100 bg-[#fbfaff] p-5">
      <form onSubmit={applyCoupon} className="mb-4">
        <label
          htmlFor="coupon"
          className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500"
        >
          <Ticket size={15} /> Promo code
        </label>
        <div className="flex gap-2">
          <input
            id="coupon"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Try MURAKOZE10"
            className="min-w-0 flex-1 rounded-xl border border-violet-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-400"
          />
          <Button type="submit" className="px-3">
            Apply
          </Button>
        </div>
        {couponError && (
          <p role="alert" className="mt-2 text-xs font-semibold text-rose-600">
            {couponError}
          </p>
        )}
      </form>
      {coupon && (
        <div className="mb-3 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
          <span className="flex items-center gap-1">
            <Check size={14} /> {coupon} applied
          </span>
          <button onClick={() => dispatch(couponRemoved())} className="underline">
            Remove
          </button>
        </div>
      )}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-slate-500">
          <span>Subtotal</span>
          <span className="font-bold text-slate-700">{formatRwf(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span className="flex items-center gap-1">
            <BadgePercent size={14} /> Discount
          </span>
          <span className="font-bold text-emerald-600">− {formatRwf(discount)}</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span className="flex items-center gap-1">
            <Truck size={14} /> Delivery
          </span>
          <span className="font-bold text-slate-700">
            {delivery === 0 ? "Free" : formatRwf(delivery)}
          </span>
        </div>
      </div>
      <div className="my-4 border-t border-dashed border-violet-200" />
      <div className="mb-4 flex items-end justify-between">
        <span className="font-extrabold text-[#24213f]">Total</span>
        <span className="text-2xl font-black tracking-tight text-[#24213f]">
          {formatRwf(total)}
        </span>
      </div>
      <Button
        className="w-full"
        onClick={() => window.alert("Demo checkout: your basket is ready!")}
      >
        Continue to checkout <span aria-hidden="true">→</span>
      </Button>
      <button
        onClick={() => dispatch(cartCleared())}
        disabled={subtotal === 0}
        className="mt-3 w-full py-2 text-xs font-bold text-slate-400 transition hover:text-rose-600 disabled:opacity-30"
      >
        Clear basket
      </button>
      <p className="mt-1 text-center text-[10px] leading-relaxed text-slate-400">
        Demo exchange rate: 1 USD = 1,300 RWF. Delivery is free above $50.
      </p>
    </div>
  )
}
