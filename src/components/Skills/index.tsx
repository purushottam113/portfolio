import { skillGroups, skillTraits } from "../../data/portfolio";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import Tag from "../ui/Tag";

const Skills = () => {
  return (
    <section className="py-20 sm:py-24" id="skills">
      <Container>
        <Reveal>
          <SectionHeading
            description="A technical toolkit spanning modern React frontend work, backend APIs, databases, and the tools used to ship production-ready applications."
            eyebrow="Skills"
            title="Technical stack with a product delivery mindset"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.06}>
              <div className="h-full rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#f2b84b]/20 bg-[#f2b84b]/10 text-xs font-semibold text-[#f2b84b]">
                    {group.icon}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.16}>
          <div className="mt-6 rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5 sm:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f2b84b]">
              Known for
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {skillTraits.map((trait) => (
                <div
                  key={trait}
                  className="rounded-2xl border border-white/6 bg-[#10131a] px-4 py-3 text-sm text-slate-300"
                >
                  {trait}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default Skills;
