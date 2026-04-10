import type { ProjectEntry } from "../../../data/portfolio";
import Tag from "../../ui/Tag";

interface ProjectCardProps {
  index: number;
  project: ProjectEntry;
}

const ProjectCard = ({ index, project }: ProjectCardProps) => {
  return (
    <article className="group h-full rounded-[1.6rem] border border-white/8 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/14 hover:bg-white/[0.045] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f2b84b]">
            {project.category}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
            {project.title}
          </h3>
        </div>

        <span className="font-mono text-sm text-slate-600">
          0{index + 1}
        </span>
      </div>

      <p className="mt-5 text-sm leading-7 text-slate-400">
        {project.description}
      </p>

      <div className="mt-5 rounded-2xl border border-white/6 bg-[#10131a] p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Why it matters
        </p>
        <p className="mt-2 text-sm leading-7 text-slate-300">
          {project.impact}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <Tag key={item}>{item}</Tag>
        ))}
      </div>
    </article>
  );
};

export default ProjectCard;
