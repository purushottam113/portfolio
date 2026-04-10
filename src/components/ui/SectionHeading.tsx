interface SectionHeadingProps {
  description: string;
  eyebrow?: string;
  title: string;
}

const SectionHeading = ({
  description,
  eyebrow,
  title,
}: SectionHeadingProps) => {
  return (
    <div className="max-w-2xl space-y-4">
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#f2b84b]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#f2b84b]" />
          {eyebrow}
        </div>
      ) : null}

      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
        {title}
      </h2>

      <p className="text-sm leading-7 text-slate-400 sm:text-base">
        {description}
      </p>
    </div>
  );
};

export default SectionHeading;
