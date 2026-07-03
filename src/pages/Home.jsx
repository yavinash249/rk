import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[870px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="A luxurious modern living room with perfectly painted pristine white walls and an accent wall featuring a subtle, high-end texture. The lighting is soft and natural, streaming through large windows to highlight the flawless finish and expert craftsmanship."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwHYKKwzGOetRc3fbXQbCmdhw5FCywDFRP7E9_hfrxbOZQAQXlqkf8yH4SPhKiv7WHAfAxAE7xFHMaDV70FT8AVHWg9ju1eWqRSIU2mE7kMksAEAYQKe5ZK9jLgFpxnuQPogUlEoX1bI_dcWit7yJGGIuFhGIq9lyqPgx4jB84BNofByNVYNUKoyydBEVD5CzMrnKKk-NpdQyUAiwlIH7larer-HZuaNhMPkhTk8sNypNr2dIz_7uYFK4B9n4ZjqJZjQPaF21OHn0"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>

        <div className="relative z-10 px-margin-desktop max-w-container-max mx-auto w-full">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block px-4 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-label-bold font-label-bold uppercase tracking-widest">
              Master Craftsman
            </span>
            <h1 className="text-display-lg-mobile md:text-display-lg font-display-lg text-white leading-tight">
              Expert Painting for Your Dream Spaces and Home.
            </h1>
            <p className="text-body-lg font-body-lg text-white/90 max-w-lg">
              Transforming residential and commercial properties with 15+ years of premium craftsmanship and meticulous attention to detail.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="tel:+9198XXXXXXXX"
                className="bg-secondary text-white px-10 py-4 rounded-full font-button text-button flex items-center justify-center gap-2 hover:bg-secondary/90 transition-all shadow-xl active:scale-95"
              >
                <span className="material-symbols-outlined select-none">call</span>
                Call Now
              </a>
              <a
                href="https://wa.me/9198XXXXXXXX"
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-button text-button flex items-center justify-center gap-2 hover:bg-white/20 transition-all active:scale-95"
              >
                <span className="material-symbols-outlined select-none">chat_bubble</span>
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>

        {/* Floating Stat */}
        <div className="absolute bottom-12 right-margin-desktop hidden lg:block">
          <div className="glass-card p-8 rounded-xl flex items-center gap-6 shadow-2xl">
            <div className="w-16 h-16 bg-on-tertiary-container text-white rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                workspace_premium
              </span>
            </div>
            <div>
              <div className="text-headline-lg font-headline-lg text-primary">15+ Years</div>
              <div className="text-body-md font-body-md text-on-surface-variant">Expert Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Bento Grid */}
      <section className="py-32 px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-16">
          <h2 className="text-headline-lg md:text-display-lg font-display-lg text-primary mb-4">Why R.K. Yadav?</h2>
          <div className="h-2 w-24 bg-on-tertiary-container"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Large Feature */}
          <div className="md:col-span-8 bg-surface-container-low p-12 rounded-2xl flex flex-col justify-between hover:shadow-lg transition-all border border-outline-variant/30">
            <div className="space-y-4">
              <span className="material-symbols-outlined text-5xl text-on-tertiary-container select-none">verified</span>
              <h3 className="text-headline-lg font-headline-lg text-primary">Expert Craftsmanship</h3>
              <p className="text-body-lg font-body-lg text-on-surface-variant max-w-xl">
                Every stroke is a testament to our dedication. We don't just paint; we create atmospheres that reflect your lifestyle and professionalism.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-secondary-container"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-on-tertiary-container"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-primary-container"></div>
              </div>
              <span className="text-label-bold font-label-bold text-on-surface-variant">Trusted by 500+ Clients</span>
            </div>
          </div>

          {/* Vertical Feature */}
          <div className="md:col-span-4 bg-primary-container text-white p-12 rounded-2xl flex flex-col items-center text-center justify-center space-y-6">
            <div className="text-6xl font-display-lg text-tertiary-fixed">15+</div>
            <div className="text-headline-md font-headline-md uppercase tracking-widest">Years of Excellence</div>
            <p className="text-body-md font-body-md text-on-primary-container">A legacy of color and precision across the city.</p>
          </div>

          {/* Small Feature 1 */}
          <div className="md:col-span-4 bg-white p-10 rounded-2xl shadow-sm border border-outline-variant/30 hover:border-secondary transition-colors">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4 select-none">format_paint</span>
            <h4 className="text-headline-md font-headline-md text-primary mb-2">Premium Materials</h4>
            <p className="text-body-md font-body-md text-on-surface-variant">We exclusively use high-grade paints from Asian Paints & Berger for lasting finishes.</p>
          </div>

          {/* Small Feature 2 */}
          <div className="md:col-span-4 bg-white p-10 rounded-2xl shadow-sm border border-outline-variant/30 hover:border-secondary transition-colors">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4 select-none">schedule</span>
            <h4 className="text-headline-md font-headline-md text-primary mb-2">On-Time Delivery</h4>
            <p className="text-body-md font-body-md text-on-surface-variant">Punctuality is our priority. We value your time and adhere strictly to project timelines.</p>
          </div>

          {/* Small Feature 3 */}
          <div className="md:col-span-4 bg-white p-10 rounded-2xl shadow-sm border border-outline-variant/30 hover:border-secondary transition-colors">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4 select-none">cleaning_services</span>
            <h4 className="text-headline-md font-headline-md text-primary mb-2">Post-Paint Cleaning</h4>
            <p className="text-body-md font-body-md text-on-surface-variant">We leave your space spotless. Professional cleaning included after every job.</p>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-32 bg-surface-container-lowest" id="services">
        <div className="px-margin-desktop max-w-container-max mx-auto">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-headline-lg md:text-display-lg font-display-lg text-primary mb-6">Our Specialties</h2>
            <p className="text-body-lg font-body-lg text-on-surface-variant">Tailored painting solutions designed for the modern lifestyle and corporate environments.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Service Card 1 */}
            <Link to="/services" className="group cursor-pointer">
              <div className="relative h-96 overflow-hidden rounded-2xl mb-6">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="A luxury residential interior featuring a modern living room with designer wall textures."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA72oeIPYeHhNngPj4pCxO02JIaMmydwRa5SP6Drr0qXQdBoXl22sJjzXh1fCwmpbbLGzC61mdYf48k1AuvOpdBgGLU8KPwJMQm4x0BmypCmRa691boEDm8P8BWe7q8_ePBk4IfAlwJ7Y6xlAo9r2My2j1e4KOwb-sCiFzLXIbfEnYAVEbsYLZeGurrGY78s7poIPJXuo0JrvNmJ5zuXLs7CZ2yWw15zHGz4N1Z2lSiQXf5rHhM7aowPgsFpTWVPLRvwdgMgqlLM2Q"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-label-bold font-label-bold text-primary">
                    Residential
                  </span>
                </div>
              </div>
              <h3 className="text-headline-md font-headline-md text-primary mb-2">Home Painting</h3>
              <p className="text-body-md font-body-md text-on-surface-variant">Elevating homes with custom textures, high-gloss finishes, and durable exterior coatings.</p>
            </Link>

            {/* Service Card 2 */}
            <Link to="/services" className="group cursor-pointer">
              <div className="relative h-96 overflow-hidden rounded-2xl mb-6">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="A contemporary corporate office space with sleek, minimal wall painting."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhBorhV8QZrSJusMgc1c7guhb7py1SvrLVK0Fp32jxCMPT4CHLe5IDiPgACl4ESsCqqwlb0BWb05O2npq2kLdVbj4M2Nr4xsLzHHBZ_MrxGsF6z5pSGYYUfttG9Iu3mFqN2Cr94fpcM5HlEUcMHP83emUedPyy3gDcZTNne0alv-Rwsorglc_vn-uXYmn5CF9ra3HQRm32FUlFKlj21U80pyhlYW3-HCPqnBHzB0qtsKdalYQG9aRRaF--c0w-GSbOd2mK2KUU7jU"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-label-bold font-label-bold text-primary">
                    Commercial
                  </span>
                </div>
              </div>
              <h3 className="text-headline-md font-headline-md text-primary mb-2">Office & Retail</h3>
              <p className="text-body-md font-body-md text-on-surface-variant">Large-scale painting projects for offices, retail stores, and warehouses with zero downtime.</p>
            </Link>

            {/* Service Card 3 */}
            <Link to="/services" className="group cursor-pointer">
              <div className="relative h-96 overflow-hidden rounded-2xl mb-6">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt="Close up of a decorative wall with metallic texture finishes and artisanal paint strokes."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuABlyAAqKbTVu9F1JEWKGHSZjsIaDTY7Ss_nPbat_LQTWJWXIP9dDUaASPme0ogBhq2d_35YpvEjeEaU0vPyzCiS-fgrOxuFJRxd2r5QLyJhCUheiCypHfxGLn-_waMVxj3fLfHeQAfbICL47SMiSxkGUs7CjkhMF7ieKTSfXH-yS3UPjtxOSnJxaAvUJXwrklTQX1-gDVFSFsRTKZMIYgE4LnbI_v0q-R8NNkyEim6hlC55XnlnCUD_jdyfbQrO4gOONeVgPs6AZo"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-label-bold font-label-bold text-primary">
                    Artistic
                  </span>
                </div>
              </div>
              <h3 className="text-headline-md font-headline-md text-primary mb-2">Texture Finishes</h3>
              <p className="text-body-md font-body-md text-on-surface-variant">Artisanal wall effects including metallic textures, stucco, and premium wallpaper applications.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-margin-desktop" id="contact">
        <div className="max-w-container-max mx-auto bg-on-tertiary-container rounded-3xl overflow-hidden flex flex-col md:row items-center p-12 md:p-24 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -ml-48 -mb-48"></div>
          <div className="relative z-10 text-center max-w-2xl mx-auto space-y-8">
            <h2 className="text-display-lg-mobile md:text-display-lg font-display-lg text-white">Ready to Refresh Your Space?</h2>
            <p className="text-body-lg font-body-lg text-white/80">Get a free consultation and quote today. No hidden costs, just premium quality service.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <a
                className="bg-white text-on-tertiary-container px-12 py-5 rounded-full font-button text-button hover:bg-surface-bright transition-all shadow-xl inline-flex items-center justify-center gap-3 active:scale-95"
                href="tel:+9198XXXXXXXX"
              >
                <span className="material-symbols-outlined select-none">call</span>
                Call Mr. R.K. Yadav
              </a>
              <a
                className="bg-green-600 text-white px-12 py-5 rounded-full font-button text-button hover:bg-green-700 transition-all shadow-xl inline-flex items-center justify-center gap-3 active:scale-95"
                href="https://wa.me/9198XXXXXXXX"
              >
                <span className="material-symbols-outlined select-none">chat</span>
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
