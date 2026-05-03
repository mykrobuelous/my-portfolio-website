// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*🧩 FOOTER SECTION - Add a footer section*/

interface Props {
    className?: string;
}

const FooterSection: React.FC<Props> = ({ className }) => {
    return (
        <footer
            className={twMerge(
                'border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500',
                className
            )}
        >
            © 2026 Myko Bacal. Built with React, TypeScript, and Tailwind CSS. Design by ChatGPT
        </footer>
    );
};

export default FooterSection;
