// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import HeroSection from './containers/HeroSection';
import AboutMeSection from './containers/AboutMeSection';
import TechStackSection from './containers/TechStackSection';
import ProjectsSection from './containers/ProjectsSection';
import FooterSection from './containers/FooterSection';

/* ===================================================================== */
/*🧩 HOMEPAGE LAYOUT - Shows the main homepage */

interface Props {
    className?: string;
}

const HomePageLayout: React.FC<Props> = ({ className }) => {
    return (
        <div className={twMerge('min-h-screen bg-slate-950 px-6 text-white', className)}>
            <HeroSection />
            <AboutMeSection />
            <TechStackSection />
            <ProjectsSection />
            <FooterSection />
        </div>
    );
};

export default HomePageLayout;
