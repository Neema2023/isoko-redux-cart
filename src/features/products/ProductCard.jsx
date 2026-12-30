import { useDispatch } from "react-redux"
import { ShoppingBag, Star } from "lucide-react"
import { itemAdded } from "../cart/cartSlice"
import { formatRwf } from "../../components/formatCurrency"
import Button from "../../components/Button"

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const outOfStock = product.stock <= 0
  return (
    <article className="group overflow-hidden rounded-[1.6rem] border border-[#e9e5f4] bg-white shadow-[0_8px_30px_rgba(36,29,72,0.045)] transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(36,29,72,0.10)]">
      <div className="relative flex h-48 items-center justify-center bg-[#f1effb] p-5">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain mix-blend-multiply transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-violet-700">
          Market pick
        </span>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="truncate text-[11px] font-bold uppercase tracking-[.12em] text-violet-500">
            {product.category?.replaceAll("-", " ") || "Groceries"}
          </p>
          <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-amber-500">
            <Star size={13} fill="currentColor" /> {product.rating?.toFixed(1) ?? "New"}
          </span>
        </div>
        <h3 className="min-h-12 font-extrabold leading-snug text-[#20203d]">{product.title}</h3>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-lg font-black text-[#20203d]">{formatRwf(product.price)}</p>
            <p className="text-[11px] text-slate-400">{product.stock} in stock</p>
          </div>
          <Button
            disabled={outOfStock}
            onClick={() => dispatch(itemAdded(product))}
            className="px-3"
          >
            <ShoppingBag size={16} /> Add
          </Button>
        </div>
      </div>
    </article>
  )
}
