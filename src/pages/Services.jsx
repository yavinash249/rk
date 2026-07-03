import React from 'react'
import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <div className="pt-12 pb-24 animate-fade-in">
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg mb-6 leading-tight">
            Professional Painting & Finishing Solutions
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            We transform spaces with precision, expertise, and a commitment to quality that lasts for generations.
          </p>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          
          {/* Section A: Surface Prep */}
          <div className="md:col-span-7 bg-surface-container-low rounded-xl overflow-hidden group hover:shadow-xl transition-shadow duration-500">
            <div className="aspect-[16/9] overflow-hidden">
              <img
                alt="A close-up high-resolution photo of a professional worker applying white wall putty with a metal spatula on a large smooth wall. The lighting is bright and clean, highlighting the meticulous texture of the plaster."
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnuVY3N1gafYARp0iokaSE_w9vYZTqSUBzWJDiggrXBRKYf6GFenj7KzpPEiaKFoPtUPdSKutI70vwbYltYif_YD23fZsQhLWy33xdslXgh8zdJt8eb4UDzmDZ0us3wbtPsMQvfgFx13euLzMe8n33HzpIsaZhRGYDULH5gs_BYlfujn6nfZrpIyPJ66dsiBfZyqDrmd8pkadwX_LrjxTHT0AVPQg36YT8djm9uyhCZlbPlv_09CfrjrGBFEeNI5nW8HtNtfesIiw"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-secondary select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                  foundation
                </span>
                <h2 className="font-headline-lg text-headline-lg">Surface Preparation</h2>
              </div>
              <p className="text-on-surface-variant mb-6">
                The foundation of a perfect finish lies in the prep work. We ensure every inch is flawless before the first drop of paint.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-1.5 rounded-full bg-tertiary-fixed/20 text-on-tertiary-fixed-variant text-label-bold">Wall Putty</span>
                <span className="px-4 py-1.5 rounded-full bg-tertiary-fixed/20 text-on-tertiary-fixed-variant text-label-bold">Plastering</span>
                <span className="px-4 py-1.5 rounded-full bg-tertiary-fixed/20 text-on-tertiary-fixed-variant text-label-bold">POP Work</span>
                <span className="px-4 py-1.5 rounded-full bg-tertiary-fixed/20 text-on-tertiary-fixed-variant text-label-bold">Leakage Repair</span>
              </div>
            </div>
          </div>

          {/* Section B: Premium Painting */}
          <div className="md:col-span-5 bg-primary-container text-on-primary rounded-xl overflow-hidden group hover:shadow-xl transition-shadow duration-500">
            <div className="aspect-square overflow-hidden">
              <img
                alt="An elegant, high-end residential interior featuring a perfectly painted deep navy blue accent wall that contrasts with warm gold decor and a minimalist cream sofa."
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ7KJMqfhOt9sOgz-Kvw2RTTcQuigQ9NRdBKN32r8hPIo7Etr35N3dyYuTUnfd9_wNtYJDaghGI73j1zmnNWJXsPST4s1txfUx-pFyxhTDACwB1JyVEIz1DOVB3dZ2dcf3II2qYURYVqc_nUDn7It2B6vxszx4D2maqRK0iQgr61gSwoBnW1OMHHKR_oXXNJXnyfN2t8i1dfM3OZ3HD5gD-VbgAJZ_2uj2XB9m7JY5BGhXx2rptS4EoLsMRQR7-8qEowcwqXpsfD8"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-secondary-fixed select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                  format_paint
                </span>
                <h2 className="font-headline-lg text-headline-lg text-white">Premium Painting</h2>
              </div>
              <p className="text-on-primary-container mb-6">
                Luxury finishes for interiors and exteriors using industry-leading brands for vibrant, lasting color.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-body-md">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px] select-none">check_circle</span>
                  Berger Silk & WeatherCoat
                </li>
                <li className="flex items-center gap-2 text-body-md">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px] select-none">check_circle</span>
                  Nerolac Impressions
                </li>
                <li className="flex items-center gap-2 text-body-md">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px] select-none">check_circle</span>
                  Dulux Velvet Touch
                </li>
              </ul>
            </div>
          </div>

          {/* Section C: Protective Coating */}
          <div className="md:col-span-5 bg-surface-container rounded-xl overflow-hidden group hover:shadow-xl transition-shadow duration-500">
            <div className="p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-secondary select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                    shield
                  </span>
                  <h2 className="font-headline-lg text-headline-lg">Protective Coating</h2>
                </div>
                <p className="text-on-surface-variant">
                  Shield your property from the elements. Specialized treatments for moisture prevention and metal longevity.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 my-6">
                <div className="bg-surface p-4 rounded-lg">
                  <span className="material-symbols-outlined text-secondary block mb-2 select-none">water_drop</span>
                  <p className="font-label-bold">Seepage Proofing</p>
                </div>
                <div className="bg-surface p-4 rounded-lg">
                  <span className="material-symbols-outlined text-secondary block mb-2 select-none">grid_view</span>
                  <p className="font-label-bold">Anti-Rust Grills</p>
                </div>
              </div>
              <img
                alt="A professional detail of an outdoor steel grill being treated with a high-gloss black anti-rust coating."
                className="rounded-lg aspect-video object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuADm3SalpbOS_k9oM0r9YRFHjMlvWs1nXzUmGEKjdGi-UKgKIM-WOhvapykeCbnhMKT6RKswb38yr8URX_B4DX1zFES_MudTcr3U_m3Ft0c2Sd1jVHjSdPC8QMZXvW63jmqjlBkC9KtSUNwotsxv_vVMmt_L3sY0xKn-unovtH64l3ITXwkFBGN-rqrRzUz_is5FKhW5SIkyGzkopHQ3e0_kZCAT0sSShU8eUGgrg0GwjMtuJVQ2IZv2JBmJU6qAC_UplCiLY-oKBo"
              />
            </div>
          </div>

          {/* Section D: Artistic Finishes */}
          <div className="md:col-span-7 bg-white rounded-xl overflow-hidden group border border-outline-variant/30 hover:shadow-xl transition-shadow duration-500">
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 overflow-hidden">
                <img
                  alt="A large-scale wall featuring a sophisticated artisan texture finish in earthy tones of beige and charcoal."
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1gn3XAXgNJFKtFXSt0YpjTZksRXya5g61TrbzAvErb3g5-Mh3tDRx97tYbecAkH7N-zDBlvdNa5hIw2KAUjHh84VQfeeGNZt5ka3uadIZDr7y3fYLDzaPTGJ4Fc9E3xrWY0DMDJ-j8qbrVSAEKvWwyxtJBBPBfymsLiS_rCRqhHLgCgUPs9eTeSxklH-wxYdpoFO4bw9kl57U0b_3NwrmPg6hyeQnDpvOCmAJzE0PClVCs1j-yURfqrrUMg0yeMJCWLHUROK9_tY"
                />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-secondary select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                    palette
                  </span>
                  <h2 className="font-headline-lg text-headline-lg">Artistic Finishes</h2>
                </div>
                <p className="text-on-surface-variant mb-6">
                  Transform your walls into canvases. Our master craftsmen specialize in high-end decorative techniques.
                </p>
                <ul className="grid grid-cols-1 gap-y-3">
                  <li className="flex items-center gap-3 font-body-md">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span> Wooden Finishing
                  </li>
                  <li className="flex items-center gap-3 font-body-md">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span> Texture Designs
                  </li>
                  <li className="flex items-center gap-3 font-body-md">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span> Stencil Artwork
                  </li>
                  <li className="flex items-center gap-3 font-body-md">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span> Italian Marble Finish
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Brand Trust Message */}
      <section className="mt-24 bg-surface-container-high py-16">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <p className="text-headline-md font-headline-md text-on-surface max-w-4xl mx-auto italic">
            "We use top-quality brands like <span className="text-secondary font-bold">Berger</span>, <span className="text-secondary font-bold">Nerolac</span>, and <span className="text-secondary font-bold">Dulux</span> for long-lasting results that protect your investment."
          </p>
          <div className="mt-10 flex justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all flex-wrap">
            <div className="font-bold text-headline-md tracking-tighter">BERGER</div>
            <div className="font-bold text-headline-md tracking-tighter">NEROLAC</div>
            <div className="font-bold text-headline-md tracking-tighter">DULUX</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mt-24 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="bg-primary text-on-primary p-12 rounded-xl flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="font-headline-lg text-headline-lg mb-2">Ready to refresh your space?</h2>
            <p className="text-on-primary/80">Get a free consultation and quote from our experts today.</p>
          </div>
          <div className="flex gap-4 relative z-10">
            <Link
              to="/contact"
              className="bg-secondary text-white px-8 py-4 rounded-lg font-button text-lg hover:bg-secondary-container transition-all active:scale-95 shadow-lg shadow-secondary/20 block text-center"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
