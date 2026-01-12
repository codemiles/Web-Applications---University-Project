
import React from 'react';

const About: React.FC = () => {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="pt-32 pb-20 bg-indigo-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">About Our Agency</h1>
          <p className="text-xl text-indigo-200 max-w-3xl mx-auto leading-relaxed">
            Discover the passion and vision behind Backbancer Agency and how we've helped hundreds of businesses thrive in the digital age.
          </p>
        </div>
      </section>

      {/* 2. About Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-indigo-50 rounded-[2.5rem] -rotate-2"></div>
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800&h=600" 
                alt="Our Office" 
                className="relative rounded-3xl shadow-2xl z-10 w-full object-cover aspect-[4/3]"
              />
            </div>
            <div>
              <span className="text-indigo-600 font-bold uppercase tracking-widest text-xs mb-4 block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">From a Small Studio to Global Reach</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Founded in 2018, Backbancer Agency started with a simple belief: that high-quality technology and design should be accessible to all businesses. We began as a team of three in a small shared space and have grown into a multi-disciplinary powerhouse.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Today, we work with startups and Fortune 500 companies alike, bringing the same level of enthusiasm and technical excellence to every single project we touch.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <h4 className="text-4xl font-bold text-indigo-600 mb-1">200+</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Projects Finished</p>
                </div>
                <div>
                  <h4 className="text-4xl font-bold text-indigo-600 mb-1">50+</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why We Are Best */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-16">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-slate-100 transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.336-6.364l-.707-.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M12 21a9 9 0 110-18 9 9 0 010 18z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Innovation First</h3>
              <p className="text-slate-500 text-sm leading-relaxed">We don't just follow trends; we create them using the latest technologies and design principles.</p>
            </div>
            <div className="bg-white p-10 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-slate-100 transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Quality Guaranteed</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Our rigorous quality control processes ensure that every pixel and line of code is perfect.</p>
            </div>
            <div className="bg-white p-10 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-slate-100 transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Client Centric</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Your success is our success. We maintain open communication and transparency throughout.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;