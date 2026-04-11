import { m, type TargetAndTransition } from "framer-motion";
import type { HeroCodeLine } from "../../data/portfolio";

interface HeroShowcaseProps {
  availability: string;
  codeBlock: readonly HeroCodeLine[];
  currentRole: {
    company: string;
    role: string;
    duration: string;
    summary: string;
  };
  location: string;
  reduceMotion: boolean | null;
}

const HeroShowcase = ({
  availability,
  codeBlock,
  currentRole,
  location,
  reduceMotion,
}: HeroShowcaseProps) => {
  const floatingAnimation: TargetAndTransition | undefined = reduceMotion
    ? undefined
    : {
        y: [0, -8, 0],
        transition: {
          duration: 6.5,
          ease: "easeInOut",
          repeat: Number.POSITIVE_INFINITY,
        },
      };

  return (
    <div className="relative">
      <m.div
        animate={floatingAnimation}
        className="absolute -left-5 top-5 z-10 hidden rounded-full border border-emerald-400/15 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-300 xl:flex"
      >
        {availability}
      </m.div>

      <div className="rounded-[1.4rem] border border-white/8 bg-[#10131a] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
        <div className="rounded-[1rem] border border-white/6 bg-[#0d1016] p-5">
          <div className="mb-5 flex items-center justify-between border-b border-white/6 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>

            <span className="rounded-full border border-white/6 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-slate-400">
              developer.ts
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_0.72fr]">
            <div className="overflow-hidden rounded-2xl border border-white/6 bg-[#0b0d12] p-4">
              <div className="space-y-2 font-mono text-[12px] leading-6 text-slate-300 sm:text-[13px]">
                {codeBlock.map((line, index) => (
                  <div key={`${line.key ?? line.value ?? line.comment ?? "line"}-${index}`} className="flex gap-4">
                    <span className="w-4 shrink-0 text-right text-slate-600">
                      {index + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      {line.comment ? (
                        <span className="text-slate-500">// {line.comment}</span>
                      ) : (
                        <span style={{ paddingLeft: `${(line.indent ?? 0) * 16}px` }}>
                          {line.key ? (
                            <>
                              <span className="text-[#c792ea]">{line.key}</span>
                              <span className="text-slate-500">
                                {line.value ? ": " : line.trailing}
                              </span>
                            </>
                          ) : null}
                          {line.value ? (
                            <>
                              <span className="text-[#ecc48d]">{line.value}</span>
                              {line.trailing ? (
                                <span className="text-slate-500">{line.trailing}</span>
                              ) : null}
                            </>
                          ) : null}
                          {!line.key && !line.value ? (
                            <span className="text-slate-500">{line.trailing}</span>
                          ) : null}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/6 bg-white/[0.03] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2b84b]">
                  Current role
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {currentRole.role}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {currentRole.company} | {currentRole.duration}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {currentRole.summary}
                </p>
              </div>

              <div className="rounded-2xl border border-white/6 bg-white/[0.03] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2b84b]">
                  Location
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Based in {location}, open to remote, hybrid, and onsite React,
                  Full Stack, and MERN opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroShowcase;
