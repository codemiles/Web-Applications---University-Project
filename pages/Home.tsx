
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQItem, Testimonial } from '../types';

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = [
    { title: 'Discovery', desc: 'We start by understanding your goals and vision.', icon: '🔍' },
    { title: 'Strategy', desc: 'Crafting a roadmap tailored to your success.', icon: '🎯' },
    { title: 'Execution', desc: 'Our experts build your solution with precision.', icon: '💻' },
    { title: 'Launch', desc: 'Deploying and optimizing for peak performance.', icon: '🚀' },
  ];

  const testimonials: Testimonial[] = [
    { name: 'Sarah Johnson', company: 'Global Tech', text: 'Backbancer Agency transformed our digital presence. Their attention to detail is unmatched.', rating: 5 },
    { name: 'Michael Chen', company: 'Creative Co', text: 'The web development team is top-tier. Highly professional and responsive throughout.', rating: 5 },
  ];

  const faqs: FAQItem[] = [
    { question: 'What services do you offer?', answer: 'We specialize in Web Development, Graphic Design, and Digital Marketing solutions.' },
    { question: 'How long does a typical project take?', answer: 'Timeline varies by scope, but most medium projects are completed within 4-8 weeks.' },
    { question: 'Do you offer ongoing support?', answer: 'Yes, we provide maintenance and support packages to keep your business running smoothly.' },
  ];

  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-32 lg:pt-48 lg:pb-48 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
            Crafting Digital Excellence for <span className="text-indigo-600">Tomorrow</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
            We are a full-service digital agency dedicated to helping brands grow. From stunning web design to result-driven marketing, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200">
              Start a Project
            </Link>
            <a href="#expertise" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-800 font-bold border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
              Our Expertise
            </a>
          </div>
          
          <div className="mt-16 animate-bounce hidden md:block">
            <a href="#how-we-work" className="text-slate-400 hover:text-indigo-600 transition-colors">
              <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* 2. How We Work */}
      <section id="how-we-work" className="py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How We Work</h2>
            <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-8 bg-slate-50 rounded-2xl text-center group hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-indigo-100">
                <div className="text-4xl mb-6">{step.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-indigo-600 text-white flex items-center justify-center rounded-full font-bold shadow-md">
                  {idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Services Section (Brief) */}
      <section id="expertise" className="py-24 bg-slate-50 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="mb-6 md:mb-0">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Expertise</h2>
              <p className="text-slate-600 max-w-lg">Tailored solutions for the modern digital landscape.</p>
            </div>
            <Link to="/services" className="text-indigo-600 font-bold flex items-center hover:underline">
              View All Services
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Graphic Design</h3>
              <p className="text-slate-600 text-sm mb-6">Visual identities that capture your brand essence and engage your audience.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Web Development</h3>
              <p className="text-slate-600 text-sm mb-6">Custom-built websites that are responsive, fast, and secure by default.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Digital Marketing</h3>
              <p className="text-slate-600 text-sm mb-6">Grow your visibility and reach with data-driven marketing campaigns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Testimonials */}
      <section id="testimonials" className="py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-slate-50 p-10 rounded-3xl relative">
                <div className="absolute top-0 right-0 p-8 text-indigo-200 opacity-50">
                   <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H11.017V21H14.017ZM5.017 21L5.017 18C5.017 16.8954 5.91242 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.017C5.46472 8 5.017 8.44772 5.017 9V11C5.017 11.5523 4.56928 12 4.017 12H2.017V21H5.017Z"/></svg>
                </div>
                <div className="flex mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-slate-700 italic mb-8 relative z-10">"{t.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section id="faq" className="py-24 bg-slate-50 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-semibold text-slate-800">{faq.question}</span>
                  <svg className={`w-5 h-5 text-indigo-600 transform transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === idx && (
                  <div className="p-6 pt-0 text-slate-600 border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call To Action Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-600 rounded-[3rem] p-12 md:p-20 text-center text-white overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 -translate-x-1/2 -translate-y-1/2 rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400 opacity-10 translate-x-1/4 translate-y-1/4 rounded-full"></div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-8 relative z-10">Ready to start your next project?</h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto relative z-10">
              Join dozens of successful businesses that have scaled with Backbancer Agency. Let's create something extraordinary together.
            </p>
            <div className="relative z-10">
              <Link to="/contact" className="inline-block px-10 py-5 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all text-lg shadow-xl">
                Contact Us Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
