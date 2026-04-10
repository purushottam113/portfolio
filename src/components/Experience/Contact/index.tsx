import { contactLinks, heroContent } from "../../../data/portfolio";
import Reveal from "../../ui/Reveal";
import SectionHeading from "../../ui/SectionHeading";

const Contact = () => {
  return (
    <section className="py-20 sm:py-24" id="contact">
      <Reveal>
        <SectionHeading
          description="If you are hiring for React, frontend, or dashboard-heavy product work, I am open to discussing the role and sharing more detail about my experience."
          eyebrow="Contact"
          title="Get in touch"
        />
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-10 rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <p className="text-sm leading-7 text-slate-400">
                I&apos;m especially interested in frontend roles where clean
                architecture, product quality, and maintainable React code are
                valued.
              </p>

              <div className="space-y-3 text-sm text-slate-300">
                <p>{heroContent.contact.email}</p>
                <p>{heroContent.contact.phone}</p>
                <p>{heroContent.location}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  className={
                    link.primary
                      ? "inline-flex min-h-12 items-center justify-center rounded-md bg-[#f2b84b] px-5 text-sm font-semibold text-[#17120a] transition hover:-translate-y-0.5 hover:bg-[#f6c86b]"
                      : "inline-flex min-h-12 items-center justify-center rounded-md border border-white/8 bg-white/[0.03] px-5 text-sm font-medium text-slate-200 transition hover:border-white/15 hover:bg-white/[0.05]"
                  }
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
