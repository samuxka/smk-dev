/**
  * @copyright 2025 smk.dev
  * @license Apache-2.0
  */

import { useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import PropTypes from 'prop-types'
import { languages } from '../i18n'

const navItems = ['home', 'about', 'work', 'contact']

const Navbar = ({ navOpen }) => {
    const { t, i18n } = useTranslation()
    const [activeSection, setActiveSection] = useState('home')
    const activeLink = useRef(null)
    const activeBox = useRef(null)

    useLayoutEffect(() => {
        const link = activeLink.current
        const box = activeBox.current

        const positionBox = () => {
            box.style.top = `${link.offsetTop}px`
            box.style.left = `${link.offsetLeft}px`
            box.style.width = `${link.offsetWidth}px`
            box.style.height = `${link.offsetHeight}px`
        }

        positionBox()
        window.addEventListener('resize', positionBox)
        return () => window.removeEventListener('resize', positionBox)
    }, [activeSection, i18n.resolvedLanguage])

    return (
        <nav id="site-nav" className={`navbar ${navOpen ? 'active' : ''}`}>
            {navItems.map((section) => (
                <a
                    key={section}
                    href={`#${section}`}
                    ref={section === activeSection ? activeLink : null}
                    className={`nav-link ${section === activeSection ? 'active' : ''} ${section === 'contact' ? 'nav-contact' : ''}`}
                    onClick={() => setActiveSection(section)}
                >
                    {t(`nav.${section}`)}
                </a>
            ))}
            <select
                aria-label={t('nav.language')}
                className="nav-language"
                value={i18n.resolvedLanguage}
                onChange={(event) => i18n.changeLanguage(event.target.value)}
            >
                {Object.entries(languages).map(([code, label]) => (
                    <option key={code} value={code} lang={code}>{label}</option>
                ))}
            </select>
            <div className="active-box" ref={activeBox} />
        </nav>
    )
}

Navbar.propTypes = {
    navOpen: PropTypes.bool.isRequired,
}

export default Navbar
