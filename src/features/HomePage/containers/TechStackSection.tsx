// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*🧩 TECH STACK SECTION - Where techstack is added*/

interface Props {
    className?: string;
}

const TechStackSection: React.FC<Props> = ({ className }) => {
    return (
        <div
            className={twMerge(
                'mx-auto mt-6 max-w-6xl rounded-3xl border border-slate-800 bg-slate-900/80 p-8',
                className
            )}
        >
            <h3 className="mb-2 text-xl font-semibold text-blue-300">Tools & Workflow</h3>

            <p className="mb-8 max-w-2xl text-sm leading-7 text-slate-400">
                I choose tools that help me build structured, maintainable, and scalable systems.
                Each part of my stack plays a clear role in keeping projects organized and easy to
                understand.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Frontend */}
                <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 p-6">
                    <h4 className="mb-3 text-lg font-semibold text-blue-300">
                        Frontend Development
                    </h4>

                    <p className="mb-4 text-sm leading-6 text-slate-300">
                        I build responsive and structured interfaces using modern frontend tools. My
                        focus is on clarity, reusability, and predictable component behavior.
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {['React', 'TypeScript', 'Tailwind CSS'].map((tool) => (
                            <span
                                key={tool}
                                className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-200"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Routing & Forms */}
                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
                    <h4 className="mb-3 text-lg font-semibold text-blue-300">
                        Routing & Form Handling
                    </h4>

                    <p className="mb-4 text-sm leading-6 text-slate-300">
                        I structure navigation and user input carefully to ensure smooth user flows
                        and reliable data validation across applications.
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {['React Router', 'React Hook Form', 'Zod'].map((tool) => (
                            <span
                                key={tool}
                                className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Backend */}
                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
                    <h4 className="mb-3 text-lg font-semibold text-blue-300">Backend Systems</h4>

                    <p className="mb-4 text-sm leading-6 text-slate-300">
                        I build backend logic with a focus on structured APIs, clear data flow, and
                        maintainable server-side architecture.
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {['Express', 'Drizzle ORM', 'PostgreSQL'].map((tool) => (
                            <span
                                key={tool}
                                className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>

                {/* NoSQL / Cloud */}
                <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 p-6">
                    <h4 className="mb-3 text-lg font-semibold text-blue-300">
                        NoSQL & Cloud Tools
                    </h4>

                    <p className="mb-4 text-sm leading-6 text-slate-300">
                        For flexible and real-time applications, I use cloud-based solutions that
                        simplify data handling and scalability.
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {['Firebase', 'Zod (Backend Validation)'].map((tool) => (
                            <span
                                key={tool}
                                className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-200"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TechStackSection;
