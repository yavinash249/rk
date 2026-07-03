import React, { useState, useRef } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    siteVisit: false
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success'
  const [error, setError] = useState('');

  const [mapStyle, setMapStyle] = useState({ transform: 'scale(1) translate(0px, 0px)' });
  const mapContainerRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleMapMouseMove = (e) => {
    if (!mapContainerRef.current) return;
    const { width, height, left, top } = mapContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 20;
    const y = ((e.clientY - top) / height - 0.5) * 20;
    setMapStyle({
      transform: `scale(1.1) translate(${x}px, ${y}px)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleMapMouseLeave = () => {
    setMapStyle({
      transform: 'scale(1) translate(0px, 0px)',
      transition: 'transform 0.5s ease-out'
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setStatus('sending');

    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setFormData({
          name: '',
          phone: '',
          message: '',
          siteVisit: false
        });
      }, 3000);
    }, 1500);
  };

  return (
    <div className="pt-12 pb-24 animate-fade-in">
      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-secondary font-label-bold text-label-bold uppercase tracking-widest mb-4 block">Get Expert Advice</span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg mb-6 leading-tight">
              Professional Painting <br />Services At Your Doorstep.
            </h1>
            <p className="text-on-surface-variant text-body-lg font-body-lg max-w-lg">
              Ready to transform your space? Contact us for premium wall textures, residential painting, and commercial solutions. Our experts are just a form away.
            </p>
          </div>
          <div className="relative h-[400px] rounded-xl overflow-hidden shadow-xl">
            <img
              className="w-full h-full object-cover"
              alt="A high-end modern interior living room being professionally painted with precision."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuANy8BZ0enrheAbRFKM_pxegJAHmrcMZSIGLy37elzi1caNG4lFQp2X5bR0ujMX-K3mk4rgRanWXJwYz0KopS8igGTGTvcIJ7O9Gg1mJOiunoAyaBiXdYsGXKtQmkb5t83xj01TASDL7GR_Kp6vOqAZw2-ORftfH4rQcbyAmc5NXlZte_ATzJiOpWiKH9-WZhqEQAfod6QZFOuYYbMaN6gq2PoGvyk21NJH6a8eRiFIjoIsmu3SxL-_ErOX6zsPGvI1dN2raLyKJ9g"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Form & Details Bento Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          
          {/* Contact Form Card */}
          <div className="lg:col-span-7 bg-white p-10 rounded-xl shadow-[0_15px_40px_-15px_rgba(15,23,42,0.12)] border border-surface-container">
            <h2 className="font-headline-lg text-headline-lg mb-8">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {error && (
                <div className="bg-error-container text-on-error-container p-4 rounded-lg text-body-md border border-error/20 flex items-center gap-2">
                  <span className="material-symbols-outlined select-none text-[20px]">error</span>
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-2">
                  <label className="font-label-bold text-label-bold text-on-surface-variant">FULL NAME</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={status !== 'idle'}
                    className="w-full h-14 px-4 rounded border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all text-body-md font-body-md disabled:bg-surface-container-low"
                    placeholder="e.g. Rahul Sharma"
                    type="text"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="font-label-bold text-label-bold text-on-surface-variant">PHONE NUMBER</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={status !== 'idle'}
                    className="w-full h-14 px-4 rounded border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all text-body-md font-body-md disabled:bg-surface-container-low"
                    placeholder="+91 98765 43210"
                    type="tel"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label className="font-label-bold text-label-bold text-on-surface-variant">MESSAGE (OPTIONAL)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  disabled={status !== 'idle'}
                  className="w-full p-4 rounded border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all text-body-md font-body-md disabled:bg-surface-container-low"
                  placeholder="Tell us about your project..."
                  rows="4"
                ></textarea>
              </div>

              <div className="bg-surface-container-low p-6 rounded-lg border border-outline-variant/30 flex items-center space-x-4">
                <div className="relative flex items-center h-5">
                  <input
                    id="site-visit"
                    name="siteVisit"
                    type="checkbox"
                    checked={formData.siteVisit}
                    onChange={handleInputChange}
                    disabled={status !== 'idle'}
                    className="h-6 w-6 rounded border-outline text-secondary focus:ring-secondary cursor-pointer"
                  />
                </div>
                <div className="text-sm leading-6">
                  <label className="font-headline-md text-headline-md text-primary cursor-pointer select-none" htmlFor="site-visit">
                    Book Free Site Visit
                  </label>
                  <p className="text-on-surface-variant text-body-md">
                    Our consultant will visit your location to provide a precise quote and color consultation.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={status !== 'idle'}
                className={`w-full h-16 rounded font-button text-button transition-all shadow-lg active:scale-[0.98] flex items-center justify-center ${
                  status === 'idle'
                    ? 'bg-primary text-on-primary hover:bg-primary-container'
                    : status === 'sending'
                    ? 'bg-primary/50 text-on-primary cursor-wait'
                    : 'bg-tertiary-container text-on-tertiary-fixed-variant font-bold'
                }`}
              >
                {status === 'idle' && 'Submit Inquiry'}
                {status === 'sending' && (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                )}
                {status === 'success' && 'Sent Successfully!'}
              </button>
            </form>
          </div>

          {/* Contact Details & Map Sidebar */}
          <div className="lg:col-span-5 space-y-gutter">
            
            {/* Contact Info */}
            <div className="bg-primary-container text-on-primary-fixed p-8 rounded-xl h-fit">
              <h3 className="font-headline-md text-headline-md mb-6">Direct Contact</h3>
              <div className="space-y-6">
                
                <div className="flex items-start space-x-4">
                  <div className="bg-secondary p-3 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-white select-none">call</span>
                  </div>
                  <div>
                    <p className="font-label-bold text-label-bold text-on-primary-container">PHONE</p>
                    <a href="tel:+9198XXXXXXXX" className="text-headline-md font-bold hover:underline">+91 98XXX XXXXX</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-secondary p-3 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-white select-none">mail</span>
                  </div>
                  <div>
                    <p className="font-label-bold text-label-bold text-on-primary-container">EMAIL</p>
                    <a href="mailto:info@rkyadavpaint.com" className="text-headline-md font-bold hover:underline">info@rkyadavpaint.com</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-secondary p-3 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-white select-none">location_on</span>
                  </div>
                  <div>
                    <p className="font-label-bold text-label-bold text-on-primary-container">ADDRESS</p>
                    <p className="text-body-lg text-white">H-Block, Sector 63, Noida, Uttar Pradesh, India - 201301</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Map Container with Parallax Hover */}
            <div
              ref={mapContainerRef}
              onMouseMove={handleMapMouseMove}
              onMouseLeave={handleMapMouseLeave}
              className="bg-surface-variant h-80 rounded-xl overflow-hidden relative shadow-md group cursor-pointer"
            >
              <img
                style={mapStyle}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0"
                alt="Map layout of Sector 63, Noida, India, showing the office location of R.K. Yadav Color Contractor."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJpSTPulrRA60nD22tzGibHA73VNKcs-BODAwBhzKc-kn5QRjFYBvR-AXLFfxZNEZ4QjJDId3Tb7iFBVVxAE58N9FqTVm5-X6w8cHhtT0aU6WBTDPm4ONINtCeUjjEKKmG_2ltsEHt_-Am8jp63jQFCoGY4ruFoiznQ1osr-6l-4bmHI2nwZcMa7YzAyfK2iTInsCBR5_U-apaqsDR0d1vZ-3T-pSHE413COW5WdAAeRYxyeR2SA9vnqpwDIbI4Tp8tpDq45lT84s"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded shadow-sm">
                <span className="text-label-bold font-label-bold text-primary">View on Google Maps</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
