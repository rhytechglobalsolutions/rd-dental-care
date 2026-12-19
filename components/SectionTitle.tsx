export default function SectionTitle({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <div
        className={`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] ${light ? "text-[#dfbf79]" : "text-[#cfa216]"}`}
      >
        <span className="h-px w-9 bg-current" />
        {eyebrow}
      </div>
      <h2
        className={` text-4xl font-normal leading-[1.08] tracking-[-.035em] md:text-6xl ${light ? "text-white" : "text-[#102b50]"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-sm leading-7 md:text-base ${light ? "text-white/65" : "text-[#627086]"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
