
import { useTranslation } from "react-i18next"

const aboutItems = [
    {
      label: 'about.projects',
      number: 5
    },
    {
      label: 'about.experience',
      number: 3
    }
  ];

const About = () => {
    const { t } = useTranslation()

    return(
        <section
            id="about"
            className="section reveal-up"
        >
            <div className="container reveal-up">
                <div className="bg-zinc-800/50 border border-zinc-500/50 rounded-sm p-5 md:p-12 reveal-up">
                    <p className="text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[60ch] reveal-up">
                        {t('about.bio')}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 md:gap-7 reveal-up">
                        {
                            aboutItems.map(({label,number}, key) => (
                                <div key={key}>
                                    <div className="flex items-center md:mb-2 reveal-up">
                                        <span className="text-2xl font-semibold md:text-4xl reveal-up">{number}</span>
                                    </div>
                                    <p className="text-sm text-zinc-400 reveal-up">{t(label)}</p>
                                </div>
                            ))
                        }

                        <div className="flex items-center justify-center w-8 h-8 bg-white rounded-sm ml-auto md:w-[40px] md:h-[40px] reveal-up">
                            <p className="text-zinc-900 text-lg font-bold md:text-xl reveal-up">S</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
