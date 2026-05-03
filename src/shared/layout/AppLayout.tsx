// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
// import PorfolioWebsite from '../container/PortfolioWebsite';
import HomePageLayout from '@/features/HomePage/HomePageLayout';

/* ===================================================================== */
/*🧩 APP LAYOUT - Main App Layout of the application*/

interface Props {
    className?: string;
}

const AppLayout: React.FC<Props> = ({ className }) => {
    return (
        <div className={twMerge('', className)}>
            <HomePageLayout />
        </div>
    );
};

export default AppLayout;
