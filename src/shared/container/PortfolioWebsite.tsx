const projects = [
    {
        title: 'Project One',
        description:
            'A short description of what this project does, who it is for, and what problem it solves.',
        tech: ['React', 'TypeScript', 'Tailwind CSS'],
        demo: '#',
    },
    {
        title: 'Project Two',
        description:
            'A simple web application built to practice clean UI, reusable components, and responsive layouts.',
        tech: ['React', 'Node.js', 'Express'],
        demo: '#',
    },
    {
        title: 'Project Three',
        description:
            'A finished personal project focused on solving a real workflow or productivity problem.',
        tech: ['TypeScript', 'Firebase', 'Tailwind CSS'],
        demo: '#',
    },
];

const techStack = [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'Firebase',
    'PostgreSQL',
    'Git',
];

export default function PorfolioWebsite() {
    return (
        <main className="min-h-screen bg-slate-950 text-white">
            {/* Hero */}
            <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">
                <div className="mb-8 flex h-32 w-32 items-center justify-center rounded-full border border-blue-400/40 bg-blue-500/10 text-4xl font-bold text-blue-300 shadow-[0_0_60px_rgba(59,130,246,0.25)]">
                    MB
                </div>

                <p className="mb-4 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
                    Software Developer
                </p>

                <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
                    Hi, I’m <span className="text-blue-400">Myko Bacal</span>
                </h1>

                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                    I build clean, useful, and modern web applications using React, TypeScript, and
                    practical full-stack tools.
                </p>

                <div className="mt-10 flex gap-4">
                    <a
                        href="#projects"
                        className="rounded-xl bg-blue-500 px-6 py-3 font-medium text-white transition hover:bg-blue-400"
                    >
                        View Projects
                    </a>

                    <a
                        href="#about"
                        className="rounded-xl border border-slate-700 px-6 py-3 font-medium text-slate-200 transition hover:border-blue-400 hover:text-blue-300"
                    >
                        About Me
                    </a>
                </div>
            </section>

            {/* About */}
            <section id="about" className="mx-auto max-w-6xl px-6 py-24">
                <h2 className="mb-6 text-3xl font-bold text-blue-300">About Me</h2>

                <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
                    <p className="max-w-3xl text-lg leading-8 text-slate-300">
                        I’m Myko Bacal, a software developer focused on building practical web
                        applications with clean structure, readable code, and simple user
                        experiences. I enjoy turning ideas into working projects and improving my
                        skills through real applications.
                    </p>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="mx-auto max-w-6xl px-6 py-24">
                <h2 className="mb-8 text-3xl font-bold text-blue-300">Tech Stack</h2>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {techStack.map((tech) => (
                        <div
                            key={tech}
                            className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-center text-slate-200 transition hover:border-blue-400 hover:bg-blue-500/10"
                        >
                            {tech}
                        </div>
                    ))}
                </div>
            </section>

            {/* Projects */}
            <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
                <h2 className="mb-8 text-3xl font-bold text-blue-300">Projects</h2>

                <div className="grid gap-6 md:grid-cols-3">
                    {projects.map((project) => (
                        <article
                            key={project.title}
                            className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]"
                        >
                            <div className="mb-5 h-40 rounded-2xl bg-linear-to-br from-blue-500/20 to-slate-800" />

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

            {/* Footer */}
            <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
                © 2026 Myko Bacal. Built with React, TypeScript, and Tailwind CSS.
            </footer>
        </main>
    );
}
