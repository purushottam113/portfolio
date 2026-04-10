import {
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { heroContent } from "../../data/portfolio";
import Container from "../ui/Container";
import HeroActions from "./HeroActions";
import HeroHighlights from "./HeroHighlights";
import HeroShowcase from "./HeroShowcase";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0.08,
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut" },
    },
  };

  return (
    <LazyMotion features={domAnimation}>
      <section
        className="relative overflow-hidden pb-20 pt-14 sm:pb-24 lg:pb-28 lg:pt-20"
        id="home"
      >
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-18">
            <m.div
              animate="visible"
              className="space-y-8"
              initial="hidden"
              variants={containerVariants}
            >
              <m.div
                className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/12 bg-emerald-400/8 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300"
                variants={itemVariants}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                {heroContent.availability}
              </m.div>

              <m.div className="space-y-5" variants={itemVariants}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                  {heroContent.location} | {heroContent.title}
                </p>

                <h1 className="max-w-xl text-4xl font-semibold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl">
                  {heroContent.headline}
                </h1>

                <p className="max-w-xl text-base leading-8 text-slate-400">
                  {heroContent.summary}
                </p>
              </m.div>

              <m.div className="space-y-4" variants={itemVariants}>
                <HeroActions actions={heroContent.actions} />
                <p className="text-sm leading-7 text-slate-500">
                  {heroContent.name} is currently building product UI at{" "}
                  <span className="text-slate-300">
                    {heroContent.currentRole.company}
                  </span>
                  .
                </p>
              </m.div>

              <m.div variants={itemVariants}>
                <HeroHighlights
                  contact={heroContent.contact}
                  proofPoints={heroContent.proofPoints}
                  recruiterNote={heroContent.recruiterNote}
                  stack={heroContent.stack}
                />
              </m.div>
            </m.div>

            <m.div
              animate="visible"
              initial="hidden"
              variants={containerVariants}
            >
              <m.div variants={itemVariants}>
                <HeroShowcase
                  availability={heroContent.availability}
                  codeBlock={heroContent.codeBlock}
                  currentRole={heroContent.currentRole}
                  location={heroContent.location}
                  reduceMotion={reduceMotion}
                />
              </m.div>
            </m.div>
          </div>
        </Container>
      </section>
    </LazyMotion>
  );
};

export default Hero;
