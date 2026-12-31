import { useDispatch } from "react-redux"
import { Minus, Plus, Trash2 } from "lucide-react"
import { itemRemoved, quantityChanged } from "./cartSlice"
import { formatRwf } from "../../components/formatCurrency"

export default function CartItem({ item }) {
  const dispatch = useDispatch()
  return (
    <article className="flex gap-3 border-b border-violet-100 py-4 last:border-0">
      <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-[#f1effb] p-2">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="h-full w-full object-contain mix-blend-multiply"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-extrabold text-[#24213f]">{item.title}</h3>
          <button
            onClick={() => dispatch(itemRemoved(item.id))}
            aria-label={`Remove ${item.title}`}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 size={16} />
          </button>
        </div>
        <p className="mt-1 text-sm font-bold text-violet-700">{formatRwf(item.price)}</p>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-xl bg-[#f6f4fb] p-1">
            <button
              onClick={() => dispatch(quantityChanged({ id: item.id, qty: item.qty - 1 }))}
              aria-label="Decrease quantity"
              className="grid h-7 w-7 place-items-center rounded-lg bg-white text-slate-600 shadow-sm hover:text-violet-700"
            >
              <Minus size={13} />
            </button>
            <span className="min-w-5 text-center text-xs font-extrabold">{item.qty}</span>
            <button
              onClick={() => dispatch(quantityChanged({ id: item.id, qty: item.qty + 1 }))}
              disabled={item.qty >= item.stock}
              aria-label="Increase quantity"
              className="grid h-7 w-7 place-items-center rounded-lg bg-white text-slate-600 shadow-sm hover:text-violet-700 disabled:opacity-30"
            >
              <Plus size={13} />
            </button>
          </div>
          <span className="text-sm font-black text-[#24213f]">
            {formatRwf(item.price * item.qty)}
          </span>
        </div>
      </div>
    </article>
  )
}
