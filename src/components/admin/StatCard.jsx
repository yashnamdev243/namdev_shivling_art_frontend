export default function StatCard({
  icon,
  label,
  value,
  highlight,
  accent = "bg-brand-100 text-brand-700",
}) {
  return (
    <div
      className={`min-w-0 rounded-2xl border bg-white p-4 shadow-[0_4px_20px_rgba(28,26,23,0.04)] transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(28,26,23,0.08)] sm:p-5 ${
        highlight
          ? "border-[#9B4444]/35 ring-2 ring-[#9B4444]/10"
          : "border-[#1C1A17]/[0.06]"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg sm:h-12 sm:w-12 sm:text-xl ${accent}`}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[#6B6459] sm:text-sm">
            {label}
          </p>
          <p className="font-display text-xl font-bold text-[#1C1A17] sm:text-2xl">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}
