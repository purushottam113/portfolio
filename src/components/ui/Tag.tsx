interface TagProps {
  children: string;
  className?: string;
}

const Tag = ({ children, className = "" }: TagProps) => {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 ${className}`.trim()}
    >
      {children}
    </span>
  );
};

export default Tag;
