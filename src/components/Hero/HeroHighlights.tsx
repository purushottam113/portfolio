import type { HeroProofPoint } from "../../data/portfolio";
import Tag from "../ui/Tag";

interface HeroHighlightsProps {
  contact: {
    email: string;
    phone: string;
  };
  proofPoints: readonly HeroProofPoint[];
  recruiterNote: string;
  stack: readonly string[];
}

const HeroHighlights = ({
  contact,
  proofPoints,
  recruiterNote,
  stack,
}: HeroHighlightsProps) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {stack.map((skill) => (
          <Tag key={skill}>{skill}</Tag>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {proofPoints.map((point) => (
          <div
            key={point.label}
            className="rounded-2xl border border-white/8 bg-white/[0.03] p-4"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2b84b]">
              {point.label}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {point.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-slate-400">
        <p className="font-medium text-white">Recruiter note</p>
        <p className="mt-2">{recruiterNote}</p>
        <div className="mt-3 flex flex-wrap gap-4 text-slate-300">
          <a className="transition hover:text-white" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a className="transition hover:text-white" href={`tel:${contact.phone}`}>
            {contact.phone}
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeroHighlights;
