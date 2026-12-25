
const sitemap = [
    {
        label: 'nav.home',
        href: '#home'
    },
    {
        label: 'nav.about',
        href: '#about'
    },
    {
        label: 'nav.work',
        href: '#work'
    },
    {
        label: 'nav.contactMe',
        href: '#contact'
    }
];

const socials = [
    {
        label: 'GitHub',
        href: 'https://www.github.com/samuxka'
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/samuxka'
    },
    {
        label: 'Instagram',
        href: 'https://www.instagram.com/samukajj'
    },
];

import { useTranslation } from 'react-i18next'
import * as btn from '../utils/Button'

const Footer = () => {
    const { t } = useTranslation()

    return (
        <footer className="section reveal-up">
            <div className="container reveal-up">

                <div className="lg:grid lg:grid-cols-2 reveal-up">
                    <div className="mb-10 reveal-up">
                        <h2 className="headline-2 mb-8 lg:max-w-[12ch] reveal-up">{t('footer.title')}</h2>

                        <btn.ButtonPrimary
                            href="mailto:samukactto@gmail.com"
                            label={t('footer.start')}
                            icon="chevron_right"
                            classes="reveal-up"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4 lg:pl-20 reveal-up">
                        <div>
                            <p className="mb-2 reveal-up">{t('footer.sitemap')}</p>

                            <ul>
                                {sitemap.map(({ label, href }, key) => (
                                    <li
                                        key={key}
                                    >
                                        <a
                                            href={href}
                                            className="block text-sm text-zinc-400 py-1 transition-colors hover:text-zinc-200 reveal-up"
                                        >
                                            {t(label)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <p className="mb-2 reveal-up">{t('footer.socials')}</p>

                            <ul>
                                {socials.map(({ label, href }, key) => (
                                    <li
                                        key={key}
                                    >
                                        <a
                                            href={href}
                                            target='_blank'
                                            className="block text-sm text-zinc-400 py-1 transition-colors hover:text-zinc-200 reveal-up"
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>

                <div className="flex items-center justify-between pt-10 mb-8 reveal-up">
                    <a
                        href="#home"
                        className="logo reveal-up"
                    >
                        <p
                            className="w-8 h-8 bg-white text-zinc-900 flex justify-center items-center text-lg font-bold rounded-sm reveal-up"
                        >S</p>
                    </a>

                    <p className=" text-zinc-500 text-sm reveal-up">
                        &copy; 2025 <span className='text-zinc-200 reveal-up'>smk.dev</span>
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer
