import MyFocusFlowImage from '@/shared/assets/projects/My Focus Flow.png';
import MyFoodJournalImage from '@/shared/assets/projects/My Food Journal.png';
import MyFoodBlogImage from '@/shared/assets/projects/My Food Blog.png';
import MindayoImage from '@/shared/assets/projects/Mindayo Center.png';
import AcknowledgementImage from '@/shared/assets/projects/Acknowledgement.png';

type ProjectType = {
    title: string;
    description: string;
    tech: string[];
    demo: string;
    image: string;
};

export const projects: ProjectType[] = [
    {
        title: 'My Focus Flow',
        description:
            'It is designed for an ADHD brain to create projects and do them step by step to eliminate the fog and overwhelm of going through a project.',
        tech: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Firebase'],
        demo: 'https://my-focus-flow-kappa.vercel.app/',
        image: MyFocusFlowImage,
    },
    {
        title: 'My Food Journal',
        description:
            'A simple web application built to record the food I eat for calorie tracking in the future.',
        tech: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Firebase'],
        demo: 'https://my-food-journal-ten.vercel.app/',
        image: MyFoodJournalImage,
    },
    {
        title: 'My Food Blog',
        description:
            'A simple blog type website to record the food I cook, restuarants I eat with a simple description of the adventures with food I have been through.',
        tech: ['React', 'Typescript', 'Tailwind CSS'],
        demo: 'https://my-food-blog-iota.vercel.app/',
        image: MyFoodBlogImage,
    },
    {
        title: 'Mindayo Website',
        description:
            'A landing page and website of a mental health Psychological Care Center called Mindayo. ',
        tech: ['React', 'Typescript', 'Tailwind CSS'],
        demo: 'https://mindayo-website-v3.vercel.app/',
        image: MindayoImage,
    },
    {
        title: 'Acknowledgement Reciept Generator',
        description:
            'Generates a simple acknowledgement reciept for a religious community for their financial transactions.',
        tech: ['React', 'Typescript', 'Tailwind CSS'],
        demo: 'https://acknowledgement-generator.vercel.app/',
        image: AcknowledgementImage,
    },
];
