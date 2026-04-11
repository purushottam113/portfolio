import { aboutContent } from "../../../data/portfolio";
import Container from "../../ui/Container";
import Reveal from "../../ui/Reveal";
import SectionHeading from "../../ui/SectionHeading";

const Info = () => {
  return (
    <section className="py-20 sm:py-24" id="about">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <SectionHeading
              description="A developer profile shaped by production React work, maintainable architecture, and growing full-stack capability."
              eyebrow="About"
              title={aboutContent.title}
            />

            <div className="mt-8 space-y-5 text-sm leading-8 text-slate-400 sm:text-base">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/6 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f2b84b]">
                    Snapshot
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                    React developer with full-stack flexibility
                  </h3>
                </div>

                <div className="hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/8 bg-[#121620] text-sm font-semibold text-white sm:flex">
                  PT
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {aboutContent.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/6 bg-[#10131a] px-4 py-4"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default Info;
