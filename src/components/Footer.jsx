import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-primary-container text-on-primary-container pt-16 pb-8 w-full mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Column 1: Brand Info */}
        <div className="space-y-6">
          <div className="text-headline-md font-headline-md font-bold text-surface">
            R.K. Yadav Color Contractor
          </div>
          <p className="text-on-primary-container/80 text-body-md leading-relaxed max-w-sm">
            Professional painting solutions for modern homes and corporate projects. Delivering excellence for over 15 years.
          </p>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-surface/10 flex items-center justify-center text-surface hover:bg-secondary transition-colors cursor-pointer" aria-label="Facebook">
              <span className="material-symbols-outlined select-none text-[20px]">thumb_up</span>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-surface/10 flex items-center justify-center text-surface hover:bg-secondary transition-colors cursor-pointer" aria-label="Instagram">
              <span className="material-symbols-outlined select-none text-[20px]">photo_camera</span>
            </a>
          </div>
        </div>

        {/* Column 2: Services */}
        <div className="space-y-4">
          <h4 className="text-surface font-bold text-body-lg">Services</h4>
          <ul className="space-y-2 flex flex-col">
            <li><Link to="/services" className="text-on-primary-container/80 hover:text-surface transition-colors hover:underline text-body-md">Residential Painting</Link></li>
            <li><Link to="/services" className="text-on-primary-container/80 hover:text-surface transition-colors hover:underline text-body-md">Commercial Painting</Link></li>
            <li><Link to="/services" className="text-on-primary-container/80 hover:text-surface transition-colors hover:underline text-body-md">Texture Finishes</Link></li>
            <li><Link to="/services" className="text-on-primary-container/80 hover:text-surface transition-colors hover:underline text-body-md">Wall Decor</Link></li>
          </ul>
        </div>

        {/* Column 3: Company */}
        <div className="space-y-4">
          <h4 className="text-surface font-bold text-body-lg">Company</h4>
          <ul className="space-y-2 flex flex-col">
            <li><Link to="/portfolio" className="text-on-primary-container/80 hover:text-surface transition-colors hover:underline text-body-md">Portfolio</Link></li>
            <li><Link to="/portfolio" className="text-on-primary-container/80 hover:text-surface transition-colors hover:underline text-body-md">Our Process</Link></li>
            <li><Link to="/contact" className="text-on-primary-container/80 hover:text-surface transition-colors hover:underline text-body-md">Contact Us</Link></li>
            <li><Link to="/" className="text-on-primary-container/80 hover:text-surface transition-colors hover:underline text-body-md">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div className="space-y-4">
          <h4 className="text-surface font-bold text-body-lg">Contact Info</h4>
          <div className="space-y-3 text-body-md text-on-primary-container/80">
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">call</span>
              +91 98XXX XXXXX
            </p>
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              Sector 63, Noida, India
            </p>
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">schedule</span>
              Mon - Sat: 9:00 AM - 8:00 PM
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-16 pt-8 border-t border-on-primary-container/20 text-center opacity-60 text-body-md">
        <p>© 2024 R.K. Yadav Color Contractor. All rights reserved. Premium Painting Solutions.</p>
      </div>
    </footer>
  )
}
