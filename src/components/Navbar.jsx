import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-sm border-b border-outline-variant/20">
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <Link to="/" className="text-headline-md font-headline-md font-bold text-primary">
          R.K. Yadav Color Contractor
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-body-md font-body-md transition-colors pb-1 ${
                  isActive
                    ? 'text-secondary font-bold border-b-2 border-secondary'
                    : 'text-on-surface-variant hover:text-primary'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Buttons */}
        <div className="hidden md:flex gap-4">
          <a
            href="tel:+9198XXXXXXXX"
            className="bg-primary text-on-primary px-6 py-2 rounded-full font-button text-button active:scale-95 transition-transform hover:bg-primary-container flex items-center justify-center"
          >
            Call Now
          </a>
          <a
            href="https://wa.me/9198XXXXXXXX"
            className="border-2 border-secondary text-secondary px-6 py-2 rounded-full font-button text-button active:scale-95 transition-transform hover:bg-secondary-container/10 flex items-center justify-center"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-primary focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined select-none">
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant/30 px-margin-mobile py-6 space-y-4">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-body-md font-body-md transition-colors py-2 ${
                    isActive
                      ? 'text-secondary font-bold'
                      : 'text-on-surface-variant hover:text-primary'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
          <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant/20">
            <a
              href="tel:+9198XXXXXXXX"
              className="bg-primary text-on-primary px-6 py-3 rounded-full font-button text-button text-center active:scale-95 transition-transform hover:bg-primary-container"
            >
              Call Now
            </a>
            <a
              href="https://wa.me/9198XXXXXXXX"
              className="border-2 border-secondary text-secondary px-6 py-3 rounded-full font-button text-button text-center active:scale-95 transition-transform hover:bg-secondary-container/10"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
