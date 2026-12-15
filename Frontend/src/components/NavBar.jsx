import React, { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useLang } from '../store/LangContext'
import LanguageSwitcher from './LanguageSwitcher'
import './NavBar.css'

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropOpen,   setDropOpen]   = useState(false)
  const [scrolled,   setScrolled]   = useState(false)
  const { t } = useLang()
  const dropRef  = useRef(null)
  const location = useLocation()

  /* Desktop top-level links — left of the dropdown */
  const TOP_LINKS = [
    { to: '/',     label: t('nav.home'),  end: true },
    { to: '/about',label: t('nav.about')           },
    { to: '/news', label: t('nav.news')            },
  ]

  /* Links inside the "Menu" dropdown */
  const MENU_LINKS = [
    { to: '/programmes',    label: t('nav.programmes')    },
    { to: '/partners',      label: t('nav.partners')      },
    { to: '/opportunities', label: t('nav.opportunities') },
    { to: '/gallery',       label: t('nav.gallery')       },
  ]

  /* Contact comes after the dropdown */
  const CONTACT_LINK = { to: '/contact', label: t('nav.contact') }

  useEffect(() => {
    setDropOpen(false)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    if (!dropOpen) return
    function handle(e) {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false)
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [dropOpen])

  const closeAll = () => { setMobileOpen(false); setDropOpen(false) }

  const menuActive = MENU_LINKS.some(l =>
    location.pathname === l.to || location.pathname.startsWith(l.to + '/'))

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">
      <div className="navbar__inner container">

        {/* Logo */}
        <Link to="/" className="navbar__logo" onClick={closeAll}
          aria-label={t('brand.logoLabel')}>
          <img src="/IpjbuLogo.jpg" alt={t('brand.logoAlt')} className="navbar__logo-img" />
          <span className="navbar__logo-text">
            <span className="navbar__logo-short">IPJBU</span>
            <span className="navbar__logo-full">IPJBU &ndash; DUHINDURE INGENDO</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="navbar__links" aria-label={t('nav.mainAria')}>

          {/* Top-level: Home, About, News */}
          {TOP_LINKS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => 'navbar__link' + (isActive ? ' navbar__link--active' : '')}>
              {label}
            </NavLink>
          ))}

          {/* "Menu" dropdown: Programmes, Partners, Opportunities, Gallery */}
          <div
            className={`navbar__dropdown${dropOpen ? ' navbar__dropdown--open' : ''}${menuActive ? ' navbar__dropdown--active' : ''}`}
            ref={dropRef}
          >
            <button
              className={`navbar__link navbar__menu-btn${menuActive ? ' navbar__link--active' : ''}`}
              onClick={() => setDropOpen(o => !o)}
              aria-haspopup="true"
              aria-expanded={dropOpen}
              aria-controls="nav-dropdown-panel"
            >
              {t('nav.menu')}
              <span className="navbar__chevron" aria-hidden="true">{dropOpen ? '▲' : '▼'}</span>
            </button>

            <div id="nav-dropdown-panel" className="navbar__dropdown-panel" role="menu">
              {MENU_LINKS.map(({ to, label }) => (
                <NavLink key={to} to={to} role="menuitem"
                  className={({ isActive }) =>
                    'navbar__dropdown-link' + (isActive ? ' navbar__dropdown-link--active' : '')}
                  onClick={closeAll}>
                  {label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Contact — after the dropdown */}
          <NavLink to={CONTACT_LINK.to}
            className={({ isActive }) => 'navbar__link' + (isActive ? ' navbar__link--active' : '')}>
            {CONTACT_LINK.label}
          </NavLink>

        </nav>

        {/* Language switcher + Donate */}
        <div className="navbar__actions">
          <LanguageSwitcher />
          <Link to="/donate" className="navbar__donate" onClick={closeAll}>
            {t('nav.donate')}
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${mobileOpen ? ' navbar__hamburger--open' : ''}`}
          onClick={() => setMobileOpen(o => !o)}
          aria-label={mobileOpen ? t('nav.close') : t('nav.open')}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <nav id="mobile-menu"
        className={`navbar__mobile${mobileOpen ? ' navbar__mobile--open' : ''}`}
        aria-hidden={!mobileOpen}>

        {/* Home, About, News */}
        {TOP_LINKS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end}
            className={({ isActive }) => 'navbar__mobile-link' + (isActive ? ' navbar__mobile-link--active' : '')}
            tabIndex={mobileOpen ? undefined : -1}
            onClick={closeAll}>{label}</NavLink>
        ))}

        {/* Menu divider + sub-links: Programmes, Partners, Opportunities, Gallery */}
        <div className="navbar__mobile-divider" aria-hidden="true">{t('nav.menu')}</div>
        {MENU_LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              'navbar__mobile-link navbar__mobile-link--sub' + (isActive ? ' navbar__mobile-link--active' : '')}
            tabIndex={mobileOpen ? undefined : -1}
            onClick={closeAll}>{label}</NavLink>
        ))}

        {/* Contact — after the sub-links */}
        <NavLink to={CONTACT_LINK.to}
          className={({ isActive }) => 'navbar__mobile-link' + (isActive ? ' navbar__mobile-link--active' : '')}
          tabIndex={mobileOpen ? undefined : -1}
          onClick={closeAll}>{CONTACT_LINK.label}</NavLink>

        {/* Language + Donate */}
        <div className="navbar__mobile-bottom">
          <LanguageSwitcher mobile disabled={!mobileOpen} />
          <Link to="/donate" className="navbar__mobile-donate"
            tabIndex={mobileOpen ? undefined : -1} onClick={closeAll}>
            {t('nav.donate')}
          </Link>
        </div>
      </nav>
    </header>
  )
}
