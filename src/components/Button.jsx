export default function Button({ children, variant = "primary", className = "", ...props }) {
  const styles =
    variant === "secondary"
      ? "border border-violet-200 bg-white text-violet-800 hover:bg-violet-50"
      : variant === "ghost"
        ? "bg-transparent text-slate-600 hover:bg-slate-100"
        : "bg-[#ff725e] text-white shadow-sm hover:bg-[#f45f4d]"
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
