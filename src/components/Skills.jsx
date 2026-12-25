import { useTranslation } from 'react-i18next'
import SkillCard from '../utils/SkillCard'

const skills = [
    { icon: 'skill-icons:typescript', label: 'TypeScript', description: 'typescript' },
    { icon: 'simple-icons:expo', label: 'Expo', description: 'expo' },
    { icon: 'skill-icons:postgresql-dark', label: 'PostgreSQL', description: 'postgresql' },
    { icon: 'skill-icons:react-dark', label: 'React.js', description: 'react' },
]

const Skills = () => {
    const { t } = useTranslation()

    return (
        <section className="section reveal-up">
            <div className="container reveal-up">
                <h2 className="headline-2 reveal-up">{t('skills.title')}</h2>
                <p className="text-zinc-400 mt-3 mb-8 max-w-[50ch] reveal-up">{t('skills.description')}</p>
                <div className="grid gap-3 grid-cols-[repeat(auto-fill,_minmax(250px,_1fr))] reveal-up">
                    {skills.map(({ icon, label, description }) => (
                        <SkillCard
                            key={label}
                            skicon={icon}
                            label={label}
                            desc={t(`skills.${description}`)}
                            classes="reveal-up"
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
