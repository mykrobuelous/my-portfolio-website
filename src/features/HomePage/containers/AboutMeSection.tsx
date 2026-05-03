// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*🧩 ABOUT ME SECTION - About me section*/

interface Props {
    className?: string;
}

const AboutMeSection: React.FC<Props> = ({ className }) => {
    return (
        <section id="about" className={twMerge('mx-auto max-w-6xl py-24', className)}>
            <div className="mb-10">
                <p className="mb-3 text-sm font-medium tracking-[0.3em] text-blue-400 uppercase">
                    About Me
                </p>

                <h2 className="text-3xl font-bold text-white md:text-4xl">
                    I build clean, organized systems for the web.
                </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
                    <p className="mb-6 leading-8 text-slate-300">
                        I’m Myko Bacal, a graduate of Business Computer Applications. Since college,
                        I have continued expanding my skills toward building websites, web
                        applications, single-page applications, and router-based systems.
                    </p>

                    <p className="mb-6 leading-8 text-slate-300">
                        I enjoy focusing on how systems are created, how different parts interact
                        with one another, and how everything can stay organized. I believe clean and
                        structured systems make development easier for other developers and clearer
                        for clients who want to understand what is happening.
                    </p>

                    <p className="mb-6 leading-8 text-slate-300">
                        My coding style is centered around readability. I usually label and organize
                        things clearly, even if it sometimes makes the code more explicit than
                        necessary. For me, readable code is valuable because it helps both technical
                        and non-technical people follow the logic of a project.
                    </p>

                    <p className="leading-8 text-slate-300">
                        Creating websites and web apps is not only work for me — it is a passion. I
                        build projects in my spare time, use the tools available to improve my
                        weaknesses, and enjoy turning ideas into real systems for businesses,
                        people, and my own personal use.
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="rounded-3xl border border-blue-400/20 bg-blue-500/10 p-6">
                        <h3 className="mb-3 text-xl font-semibold text-blue-300">What I Build</h3>

                        <ul className="space-y-3 text-slate-300">
                            <li>• Websites</li>
                            <li>• Web applications</li>
                            <li>• Single-page applications</li>
                            <li>• Router-based systems</li>
                            <li>• Personal productivity systems</li>
                        </ul>
                    </div>

                    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                        <h3 className="mb-3 text-xl font-semibold text-blue-300">Current Focus</h3>

                        <p className="leading-7 text-slate-300">
                            I am currently focused on creating websites for freelance work while
                            also building my own systems for personal use and continuous learning.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMeSection;
