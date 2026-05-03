// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*🧩 HERO SECTION - Shows the hero section*/

interface Props {
    className?: string;
}

const HeroSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-20 text-center',
                className
            )}
        >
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
    );
};

export default HeroSection;
