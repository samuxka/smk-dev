/**
  * @copyright 2025 smk.dev
  * @license Apache-2.0
  */

import { Icon } from "@iconify/react";
import Navbar from "./Navbar"
import { useState } from "react"
import { useTranslation } from "react-i18next"

const Header = () => {
    const { t } = useTranslation()
    const [navOpen, setNavOpen] = useState(false)

    return (
        <header className="fixed top-0 left-0 w-full h-20 flex items-center z-40 bg-gradient-to-b from-zinc-900 to-zinc-900/0 reveal-up">
            <div className="max-w-screen-2xl w-full mx-auto px-4 flex justify-between items-center md:px-6 md:grid md:grid-cols-[1fr,auto,1fr] md:gap-3 reveal-up">
                <h1>
                    <a href="/" className="logo flex gap-2 items-center group reveal-up">
                        <span className="boxLogo bg-white w-9 h-9 flex items-center justify-center rounded-sm reveal-up">
                           <span className="text-zinc-900 font-bold text-xl reveal-up">S</span>
                        </span>
                        <span className="flex items-center reveal-up gap-1">
                            <span className="text-lg reveal-up">Samuka.dev</span>
                            <Icon icon="fluent-emoji:call-me-hand" width="30" height="30" className="-rotate-12 group-hover:animate-wave"/>
                        </span>
                    </a>
                </h1>

                <div className="relative md:justify-self-center reveal-up">
                    <button
                        className="menu-btn md:hidden reveal-up"
                        type="button"
                        aria-label={t('nav.menu')}
                        aria-expanded={navOpen}
                        aria-controls="site-nav"
                        onClick={() => setNavOpen((prev) => !prev)}
                    >
                        <span className="material-symbols-rounded reveal-up" aria-hidden="true">
                            {navOpen ? 'close' : 'menu'}
                        </span>
                    </button>

                    <Navbar navOpen={navOpen}/>
                </div>

                <a 
                    href="#contact"
                    className="btn btn-secondary max-md:hidden md:justify-self-end reveal-up"
                >   
                    {t('nav.contactMe')}
                </a>
            </div>
        </header>
    )
}

export default Header