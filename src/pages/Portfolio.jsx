import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

// BeforeAfterSlider component for image comparisons
function BeforeAfterSlider({ beforeImg, beforeAlt, afterImg, afterAlt, title, desc }) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  useEffect(() => {
    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      handleMove(e.clientX);
    };

    const handleTouchMove = (e) => {
      if (!isDragging.current) return;
      if (e.touches && e.touches[0]) {
        handleMove(e.touches[0].clientX);
      }
    };

    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchend', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm group">
      <div 
        ref={containerRef}
        className="before-after-container relative select-none"
      >
        {/* Before Image */}
        <img
          alt={beforeAlt}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          src={beforeImg}
        />
        
        {/* After Image Container with Clip Path */}
        <div
          className="after-image absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
        >
          <img
            alt={afterAlt}
            className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
            src={afterImg}
          />
        </div>

        {/* Handle */}
        <div
          className="slider-handle"
          style={{ left: `${sliderPosition}%` }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        ></div>

        {/* Badges */}
        <div className="absolute top-4 left-4 bg-primary/80 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider z-20">
          Before
        </div>
        <div className="absolute top-4 right-4 bg-secondary/80 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider z-20">
          After
        </div>
      </div>
      <div className="p-8">
        <h3 className="font-bold text-headline-md mb-2">{title}</h3>
        <p className="text-on-surface-variant text-body-md">{desc}</p>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'Skyline Villa Estate',
      category: 'Residential',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAXWrAVXmU2iasfEXaJGvtBW2ttZPWUf3vSIceQtxz6_09VAWAZL6yrpeaxwf97_VODfPmH-p6y2qMtEq3hE6Hb-q6J-mxLcTNr2-m_cwD9ORvQcKiMV24oxKrC9J19RDM2ZOfbOSon4DJgbGRFBDyKJ-hlw3rCrHyjs9ABgEek70Wjf-aTbL2KNPYwXhcapLiUJaea5JbHFNnTc5BnebiGdgDvMu-VfAVB3YkGWVGXA5HdU6Ad7l3vuBkF6GlXzokI2fPPDnl_wg',
      alt: 'Skyline Villa Estate exterior view showing clean white painting finishes.',
      colSpan: 'md:col-span-2 md:row-span-2'
    },
    {
      id: 2,
      title: 'Tech Hub HQ Lobby',
      category: 'Commercial',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm6-kEGhf9vn99Oks3IKESXG33D6aYKrdpGfJhKCy_-BjTigluPedjmrke4HbkKvrstUaHSwe2U-rADUf2RnQDw4cn6-cpLpVPIQqq88PqimKNERwS3wMAoEAeNtJW0D5PutqLgzKPE7M6wOzlK7YU7UUM9fHHMqFVYLFq9aQcZuyd1o5U8jQFMGy993aD3zfADp4w_euAjb36rIIuz4HXuAnxeXHQUiJQxWjgkALnehbOC5EEpGEkgsRGD7rl0G3cSkEgV0ztVzU',
      alt: 'Large commercial office lobby wall painting.',
      colSpan: 'md:col-span-2'
    },
    {
      id: 3,
      title: 'Bespoke Kitchen Finish',
      category: 'Residential',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIiQGV7vBZsRO-GY0akT-clcDKZKO_dTK9hd6G9xv9omFqvG8Ywq4TNg2qFDoAaKUwjZUSvJ8WaxikwgL2FwGcTmcENTZ4g-BrkKuGGxGbTUAidV51OxgS3UVBkj-LiKUKp894SW0Wu9u9YGjxJXJgKPvU2aZxfEZzYbMtrSUBg_B3HEUVNlZnbHMFujzH-2ZbGqNpZY2k5oeH0TPng_fWpS_mZbp6nRmeakyqN01m124sYK-FaPS77xW97roP4Qmn9QHyVSe1yo0',
      alt: 'Premium kitchen cabinetry spray painting finish.',
      colSpan: ''
    },
    {
      id: 4,
      title: 'Accent Texture Series',
      category: 'Residential',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxDHbrLGgSDzriYhRI4FC4CH2jmqnI-lfP8BiHnOdu7Z4m0sh-XUCegy0R6QvLJPD4KO7oq4n0wXA1uARNGBMuBRYEidXeKgnS-d6AQaDidfXUBr9xCI3NY0eQuQl6dtb2WOcevUutdjkTzDqt7X-VSH-7D8AK295y7zhqI2yjvugfMks-Gpx8slhTUPz0H02ungFTWeWkGJMQsbHG7t_72kx61Uk97V4gVFJKlHeVU9-_C5uWYJSnGwvwVvbAvKk-O7NiqGNT0_E',
      alt: 'Artistic bedroom plaster accent wall detail.',
      colSpan: ''
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[614px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Excellence in Every Brushstroke background showing close-up painting action"
            className="w-full h-full object-cover grayscale-[0.2] brightness-[0.4]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmxAZkvQ20LW01wZXY1L6RJEjpS7ANnuGk0-YY97P-jjeZRNMk6l0eRZ-Et--3WY_xRtIwrOnmLTFxtxsjDZfcyEXoRU4SK0oqZlkW_2k67LLhC9gVyV14AxefmGcve_Y6mQxnRK32kUdphrY3ZL8nNxtAKPgKm4NJSgBCDvYVUqhb_ZyYK510-AqSnsV3UxOdWv3SaCLlujdKofyUiUG98x9PuzUFFspWo7c3Y3hfLPZ3Jvf5yZQqZzTLCVLGTCFQGh8wgo2anzA"
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl px-margin-mobile">
          <h1 className="text-white font-display-lg text-display-lg-mobile md:text-display-lg mb-6">
            Excellence in Every Brushstroke
          </h1>
          <p className="text-white/80 font-body-lg text-body-lg">
            Showcasing the precision and mastery of R.K. Yadav's premium painting solutions.
          </p>
        </div>
      </section>

      {/* Our Manual Craftsmanship Section */}
      <section className="py-32 bg-white">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-secondary font-label-bold text-label-bold tracking-widest uppercase mb-4 block">The Process</span>
              <h2 className="font-headline-lg text-display-lg-mobile md:text-headline-lg mb-8">Our Manual Craftsmanship</h2>
              <p className="text-on-surface-variant mb-12 leading-relaxed">
                Precision is not just a standard; it is our identity. Unlike automated finishes, our hand-applied techniques ensure every corner, texture, and edge receives dedicated attention. We treat every wall as a canvas for premium quality.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="bg-secondary-fixed p-4 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary select-none">brush</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-headline-md mb-2">Detailed Surface Prep</h4>
                    <p className="text-on-surface-variant">Thorough scraping, sanding, and priming to create the perfect foundation for color longevity.</p>
                  </div>
                </div>
                
                <div className="flex gap-6 items-start">
                  <div className="bg-secondary-fixed p-4 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary select-none">texture</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-headline-md mb-2">Layering Mastery</h4>
                    <p className="text-on-surface-variant">Multi-stage application process for depth of color and uniform texture across all surfaces.</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="bg-secondary-fixed p-4 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary select-none">verified</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-headline-md mb-2">Final Inspection</h4>
                    <p className="text-on-surface-variant">A rigorous 20-point quality check to ensure a flawless, commercial-grade finish.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img
                  alt="A detailed view of brushes, paint swatches, and paint bucket."
                  className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdF55O4nQCx74cR-AXCIt-P-NAWZ0qod0RnhjdRJQ9ue71BsYe2xfWUYFkGfG1uvnESngDOBtQSJsEYrmdkTxhcJDWeZ5PwxV8fb45CzOoWavRDwi_RmMie4Wng5Xcf5KTAoI61AnIhoXJDGzykOaByqQn-vNlYJq3YBaP-37Tt3RXvyJXnpLqVmWZORI2mS2n3W78OH3VBMGEO8dC_B7WMkiBSSJNS_-kO2YJbrFSQBfaYUeshP8AWdbTHJopTUnO1Aurv6b1O6E"
                />
                <img
                  alt="A worker meticulously plastering a wall corner."
                  className="w-full aspect-square object-cover rounded-lg shadow-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwSSa6sQlh88zCb7F0T13Dvt2cHIQXlGgsofF9vIuR28FDO6xOh8LHCo8ZcXLQpfTiSDvTNSRwSSZBQaaT5ESm0b0zzwlz5Ca1PBMIOi4lcwBlATtyHZ7ODjmjBd3l3k9dG509v-oc7nzjrxFsYk7axf-1YA7BXrQynPdXgt12ZoQKtR7gPrjzrDpePmbpKWJlXg8AUUjnMzdj5SWX_myb2dMY3AtM4uvPOUx-6Ay0olbgXLcLA_kZ4JQzvAiTtc8zgEkVtcNn3Gw"
                />
              </div>
              <div className="space-y-4">
                <img
                  alt="Freshly painted navy living room interior."
                  className="w-full aspect-square object-cover rounded-lg shadow-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJHFh4oYo1qQhMCB0-RECwHuIvfxVrrA3fGhZk7CnHc_ig5CbWzSf217YE7iieSDYIBtaivFauJExSTqrMqe6pnBT2xD6_ii3IfpFY38W4u11a2gx_QlXjXCPuCBljbPg-XSydOi3mupm_LQPBafXIRa94lhzN6q9eUA78mlc05TOg90k5NYpiJXstxSFqLsULd1IhTIB9rFISXCJ5Vgk5pmnipaeT3qERudy6oQ8JGXWxAFO3yLdWnntlNMckFCj3Q4Hl_-o42F4"
                />
                <img
                  alt="A professional painter inspecting the quality of a wall finish."
                  className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUH-KyTnVZhA9ksPnJC6KMbfqKDsJZJ8y6xZ8xBTQjwbbbQuHbjQ68rriQMSiG1X_EMO-_VOdpOTabL-ujfoS80bssnkLoHBCEainbP_Y7en3CWJcKMjrANZHhIt7F8zkBbD094FMWupTuhaQ42rz--OCpUvu8Yv3e0qP2cia9hB7FILESqOuT5pXB9VBYWpr_X3SVSN7PnZiXt3In7ANAd1cumeCuMPCG6_HqBDBDTKHEM7AsVgi2uSg8Xr0i-g1AxcK0QcQd2m8"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Showcase */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg mb-4">The Transformation</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              Witness how we breathe new life into spaces through professional wall repair and premium finishing.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {/* Slider 1: Wall Repair */}
            <BeforeAfterSlider
              beforeImg="https://lh3.googleusercontent.com/aida-public/AB6AXuDIIBdYGipnmlr03rfXRachL7F5NCf706SeseoyRAuv9cMvrp29r6qZERnQziXlS9X19BMbM4IjQHgJDMdTtCQ7ddI758R_MlvMX5TvRVEIBkiBGRxbu2oigYFVduDhxAINPNencyZPW6l-UpBrLVcu8xrfDNy8oNEvrGBliGHqcCj2Q1uBSmQVHoyHzPdMlhRE6hsHZst02gXgtmiMQbkVOlN_Ct_LHYsiossInFCTO5jZhbtF4u95FOilo-JIXbK4Ki67eJMPWAE"
              beforeAlt="Damaged wall with cracks and stains."
              afterImg="https://lh3.googleusercontent.com/aida-public/AB6AXuCTgpjo6n3HHjmOSyKUr3E_-ci8JpLXq57a3X-ULdmbYzmx8lUY63g6RhuenoFXct-YzpYOsaq4mAKnlpHLOJeI8kkOvG7Ee2f1lrlMWYb0uwYmBHVRQC6hENFIT32a5-sEtMKZh3K6BHf0apoukvi5DfYgt0COipb1JPmKTh5a5ymRM5neEgHnv53JDx18gdpwy2EXC_Mfv3BV8tJzAC7zYiAxuxgSRb4daBZLY9Yiid_DvorTtBAHHn_hNB2lyxuuu5JC63I2jzg"
              afterAlt="Same wall perfectly repaired and painted cream."
              title="Structural Wall Repair"
              desc="Restoring integrity to cracked and damaged surfaces before the final coat."
            />

            {/* Slider 2: Texture Finish */}
            <BeforeAfterSlider
              beforeImg="https://lh3.googleusercontent.com/aida-public/AB6AXuBmABlCqqv1p3wP7PPWet7Zfsw0nRwj4nk0nzW6-LEOAao6wBELtTvI6Bi8NJEYDf9CSeNUwSEtDVvHBqlbtEgeaR6dDgIKiz3RNaTCVygRGBL-iw-xoAiho9wmhQwM4xb3SjBL00dfJvX5dFZ8yxc3zwKDI6FxwEXMj_aOOaOoui9jO8w9rWn5K0X30viZN3F0B5RztfsZk10BS4q9iM6CFyqDbX80d4NTqbjoYuD-z_ewkJnY03gvx3XxwKrEuyGwJuSXjecSbtI"
              beforeAlt="Plain dull white wall."
              afterImg="https://lh3.googleusercontent.com/aida-public/AB6AXuCylsxzgtPC1BPj0JatyQC1wWRiUPtCiKgqdzJSn5TFbCq5fbz8lgUZ8wfbddCO1yU5Xck3ftFZftuJwFW_j6xl4MrBudE39IStm75_PnUwNJRtl5-uMLH_T4JEIrfxaKn71Az59XSKf8CBgf8RnqWbxrs-Ze0bmtRSrfjS1c-8Iyp_PS3C3-B46vXGKnuZsevgKvoVn6Hmelsvj3aa2D66dv6ol4XjF2gciugT4IWoH0mzrbHkueimaC455vBphqZCJR6H7EPEPwY"
              afterAlt="Same wall with premium dark green and gold metallic texture."
              title="Premium Texture Finishes"
              desc="Converting plain surfaces into sophisticated architectural statements."
            />
          </div>
        </div>
      </section>

      {/* Bento Grid Portfolio */}
      <section className="py-32 bg-white">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="font-headline-lg text-headline-lg mb-4">Our Gallery of Excellence</h2>
              <p className="text-on-surface-variant">A curated selection of our residential and commercial masterpieces across the city.</p>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex gap-2 bg-surface-container-low p-1.5 rounded-full border border-outline-variant/30">
              {['All', 'Residential', 'Commercial'].map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2 rounded-full font-label-bold text-label-bold transition-all ${
                    filter === category 
                      ? 'bg-secondary text-white shadow' 
                      : 'hover:bg-secondary-fixed/50 text-on-surface-variant'
                  }`}
                >
                  {category === 'All' ? 'All Projects' : category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Portfolio */}
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[800px] transition-all duration-500">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`relative overflow-hidden rounded-xl group ${project.colSpan} h-80 md:h-auto`}
              >
                <img
                  alt={project.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={project.img}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                  <span className="text-tertiary-fixed font-label-bold text-label-bold uppercase">
                    {project.category}
                  </span>
                  <h4 className="text-white font-headline-md">{project.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-container text-center">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <h2 className="text-white font-display-lg text-display-lg-mobile md:text-display-lg mb-8">
            Ready to Transform Your Space?
          </h2>
          <p className="text-white/60 mb-12 max-w-2xl mx-auto font-body-lg">
            Get a free consultation and project estimate from our expert painting team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="bg-secondary text-white px-12 py-5 font-button text-button rounded-full active:scale-95 transition-transform hover:shadow-lg hover:shadow-secondary/20 block text-center"
            >
              Book a Free Consultation
            </Link>
            <Link
              to="/services"
              className="border-2 border-white/20 text-white px-12 py-5 font-button text-button rounded-full active:scale-95 transition-transform hover:bg-white/10 block text-center"
            >
              View Service Details
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
