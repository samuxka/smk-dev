import { useTranslation } from "react-i18next"
import ProjectCard from "../utils/ProjectCard";

const works = [
    {
        imgSrc: '/images/project-1.png',
        titleKey: 'work.erpcastelo',
        tags: ['logos:react', 'skill-icons:supabase-dark', 'logos:typescript-icon', 'logos:expo-icon'],
        projectLink: 'https://erpcastle.com'
    },
    {
        imgSrc: '/images/project-5.jpg',
        titleKey: 'work.comingSoon',
        tags: [],
        projectLink: '/'
    },
    {
        imgSrc: '/images/project-4.jpg',
        titleKey: 'work.comingSoon',
        tags: [],
        projectLink: '/'
    },
    {
        imgSrc: '/images/project-6.jpg',
        titleKey: 'work.comingSoon',
        tags: [],
        projectLink: '/'
    },
    {
        imgSrc: '/images/project-5.jpg',
        titleKey: 'work.comingSoon',
        tags: [],
        projectLink: '/'
    },
    {
        imgSrc: '/images/project-6.jpg',
        titleKey: 'work.comingSoon',
        tags: [],
        projectLink: '/'
    },
];

const Work = () => {
    const { t } = useTranslation()

    return (
        <section className="section reveal-up" id="work">
            <div className="container reveal-up">
                <h2 className="headline-2 mb-8 reveal-up">
                    {t('work.title')}
                </h2>

                <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))] reveal-up">
                    {works.map(({imgSrc, title, titleKey, tags, projectLink}, key) => (
                        <ProjectCard
                            key={key}
                            imgSrc={imgSrc}
                            title={titleKey ? t(titleKey) : title}
                            tags={tags}
                            projectLink={projectLink}
                            classes="reveal-up"
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Work
