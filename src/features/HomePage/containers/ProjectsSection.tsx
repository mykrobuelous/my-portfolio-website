// 📦 LIBRARIES IMPORT
import { projects } from '@/collection/data/data';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*🧩 PROJECTS SECTION - Project Section*/

interface Props {
    className?: string;
}

const ProjectsSection: React.FC<Props> = ({ className }) => {
    return (
        <section id="projects" className={twMerge('mx-auto max-w-6xl px-6 py-24', className)}>
            <h2 className="mb-8 text-3xl font-bold text-blue-300">Projects</h2>

            <div className="grid gap-6 md:grid-cols-3">
                {projects.map((project) => (
                    <article
                        key={project.title}
                        className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]"
                    >
                        <img
                            src={project.image}
                            className="mb-5 h-40 rounded-2xl border border-slate-900"
                        />

                        <h3 className="mb-3 text-xl font-bold text-white">{project.title}</h3>

                        <p className="mb-5 leading-7 text-slate-400">{project.description}</p>

                        <div className="mb-6 flex flex-wrap gap-2">
                            {project.tech.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-300"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        <a
                            href={project.demo}
                            className="inline-block rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-400"
                        >
                            Live Demo
                        </a>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default ProjectsSection;
