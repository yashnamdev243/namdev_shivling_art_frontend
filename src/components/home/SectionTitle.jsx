export default function SectionTitle({
  title,
  subtitle,
  center = true,
}) {
  return (
    <div className={`${center ? "text-center" : ""} mb-10 sm:mb-14`}>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 sm:text-sm sm:tracking-[0.28em]">
        {subtitle}
      </span>

      <h2 className="mt-3 break-words text-2xl font-bold leading-tight text-[#1C1A17] sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
