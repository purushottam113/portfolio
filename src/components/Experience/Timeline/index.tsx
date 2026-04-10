import { experiences } from "../../../data/portfolio";
import Reveal from "../../ui/Reveal";
import SectionHeading from "../../ui/SectionHeading";
import Tag from "../../ui/Tag";

const Timeline = () => {
  return (
    <section className="py-20 sm:py-24" id="experience">
      <Reveal>
        <SectionHeading
          description="Experience centered on production React delivery, business workflows, and the kind of frontend responsibility teams expect from a dependable product engineer."
          eyebrow="Experience"
          title="Hands-on product work with enterprise UI focus"
        />
      </Reveal>

      <div className="mt-12 space-y-5">
        {experiences.map((experience, index) => (
          <Reveal key={experience.company} delay={index * 0.06}>
            <article className="rounded-[1.65rem] border border-white/8 bg-white/[0.03] p-5 sm:p-6">
              <div className="flex flex-col gap-4 border-b border-white/6 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f2b84b]">
                    {experience.company}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                    {experience.title}
                  </h3>
                </div>

                <div className="rounded-full border border-white/8 bg-[#10131a] px-3 py-1.5 text-xs font-medium text-slate-400">
                  {experience.duration}
                </div>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <ul className="space-y-4">
                  {experience.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-7 text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f2b84b]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl border border-white/6 bg-[#10131a] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Core stack
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {experience.stack.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
