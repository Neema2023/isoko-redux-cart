import { AlertCircle, RefreshCw } from "lucide-react"
import { useProducts } from "./useProducts"
import ProductCard from "./ProductCard"

function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-[1.6rem] border border-violet-100 bg-white">
      <div className="h-48 bg-violet-100" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/3 rounded bg-violet-100" />
        <div className="h-5 w-4/5 rounded bg-slate-100" />
        <div className="h-9 rounded bg-slate-100" />
      </div>
    </div>
  )
}

export default function ProductGrid() {
  const { data = [], isPending, isError, error, refetch, isFetching } = useProducts()
  if (isPending)
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    )
  if (isError)
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 p-8 text-center">
        <AlertCircle className="mx-auto mb-3 text-rose-500" size={30} />
        <h3 className="font-extrabold text-rose-900">We couldn't load the market</h3>
        <p className="mt-1 text-sm text-rose-700">
          {error?.message || "Please check your connection and try again."}
        </p>
        <button
          onClick={() => refetch()}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white"
        >
          <RefreshCw size={15} /> Try again
        </button>
      </div>
    )
  return (
    <div>
      <div className="mb-4 flex items-center justify-end">
        <span className="text-xs font-medium text-slate-400">
          {isFetching ? "Updating…" : `${data.length} products`}
        </span>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
