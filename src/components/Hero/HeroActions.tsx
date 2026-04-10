import type { HeroAction } from "../../data/portfolio";

interface HeroActionsProps {
  actions: readonly HeroAction[];
}

const HeroActions = ({ actions }: HeroActionsProps) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {actions.map((action) => {
        const className =
          action.variant === "primary"
            ? "inline-flex min-h-12 items-center justify-center rounded-md bg-[#f2b84b] px-5 text-sm font-semibold text-[#17120a] transition hover:-translate-y-0.5 hover:bg-[#f6c86b]"
            : "inline-flex min-h-12 items-center justify-center rounded-md border border-white/8 bg-white/[0.03] px-5 text-sm font-medium text-slate-200 transition hover:border-white/15 hover:bg-white/[0.05]";

        return action.external ? (
          <a
            key={action.label}
            className={className}
            href={action.href}
            rel="noreferrer"
            target="_blank"
          >
            {action.label}
          </a>
        ) : (
          <a key={action.label} className={className} href={action.href}>
            {action.label}
          </a>
        );
      })}
    </div>
  );
};

export default HeroActions;
