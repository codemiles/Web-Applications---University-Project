
import React from 'react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const allServices = [
    {
      id: 'web-dev',
      title: 'Web Development',
      desc: 'Scalable, performant, and secure web applications built with modern frameworks like React and Node.js.',
      features: ['E-commerce Solutions', 'Custom Web Apps', 'CMS Integration', 'Responsive Design'],
      color: 'bg-indigo-600',
      lightColor: 'bg-indigo-50',
      longDesc: 'Our web development process is focused on creating high-performance digital experiences. We don\'t just build websites; we build business tools that are optimized for speed, SEO, and accessibility. Whether you need a simple landing page or a complex enterprise application, our team uses the latest tech stack to ensure your project is future-proof.',
      benefits: ['Optimized for core web vitals', 'Mobile-first architectural approach', 'Secure and scalable cloud hosting', 'Easy-to-manage content systems'],
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800&h=600',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      id: 'graphic-design',
      title: 'Graphic Design',
      desc: 'Creating visual stories that leave a lasting impression on your audience and build brand trust.',
      features: ['Brand Identity', 'Logo Design', 'UI/UX Design', 'Marketing Material'],
      color: 'bg-emerald-600',
      lightColor: 'bg-emerald-50',
      longDesc: 'Design is the silent ambassador of your brand. Our creative team dives deep into your brand values to craft visual identities that resonate with your target audience. We combine aesthetics with usability to create designs that aren\'t just beautiful, but also functional and conversion-oriented.',
      benefits: ['Consistent brand voice across all media', 'Psychology-driven color & font selection', 'Modern, clean, and timeless aesthetics', 'High-resolution assets for print and web'],
      imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800&h=600',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      desc: 'Strategic marketing to increase your reach, drive traffic, and convert leads into loyal customers.',
      features: ['SEO Optimization', 'Social Media Management', 'Content Strategy', 'PPC Campaigns'],
      color: 'bg-amber-600',
      lightColor: 'bg-amber-50',
      longDesc: 'In a crowded digital world, being seen is the first step to success. Our marketing strategies are data-driven and results-oriented. We analyze your competitors and market trends to position your brand where it matters most, ensuring a high return on investment for your advertising spend.',
      benefits: ['Increased organic search visibility', 'Engaging social media presence', 'High-conversion ad copywriting', 'Monthly performance reports and insights'],
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      id: 'app-dev',
      title: 'App Development',
      desc: 'Mobile experiences that feel native and fast on every device, keeping your users engaged on the go.',
      features: ['iOS & Android', 'Hybrid Apps', 'App Store SEO', 'Backend Integration'],
      color: 'bg-pink-600',
      lightColor: 'bg-pink-50',
      longDesc: 'We bring your mobile ideas to life with high-performance applications. Our development team focuses on user retention and smooth navigation, ensuring your app provides real value to your users. We handle the entire lifecycle from prototyping to deployment in the App Store and Google Play.',
      benefits: ['Seamless cross-platform functionality', 'Intuitive user interface (UI)', 'Real-time push notifications', 'Robust offline capabilities'],
      imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=600',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 'cloud-solutions',
      title: 'Cloud Solutions',
      desc: 'Migrate and scale your infrastructure with our expert cloud management and deployment services.',
      features: ['AWS/Azure Setup', 'Server Maintenance', 'Security Audits', 'Database Management'],
      color: 'bg-cyan-600',
      lightColor: 'bg-cyan-50',
      longDesc: 'Move your business forward with cloud infrastructure that grows with you. We help you reduce costs and improve reliability by optimizing your server configurations and implementing automated scaling solutions. Security is our top priority, with constant monitoring and redundancy backups.',
      benefits: ['99.9% uptime guarantees', 'Automated security patching', 'Cost-optimized cloud resource usage', 'Global content delivery (CDN)'],
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800&h=600',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      id: 'it-consultation',
      title: 'IT Consultation',
      desc: 'Strategic advice to help you make informed decisions about your technology stack and future growth.',
      features: ['Tech Audits', 'Process Optimization', 'Security Strategy', 'Product Roadmap'],
      color: 'bg-slate-700',
      lightColor: 'bg-slate-100',
      longDesc: 'Leverage our years of experience to solve your most complex technical challenges. Our consultants work closely with your leadership team to align technology with business goals. We provide unbiased advice on tool selection, system architecture, and digital transformation roadmaps.',
      benefits: ['Expert advice on legacy migration', 'Strategic resource allocation', 'Risk mitigation and security reviews', 'Technology ROI optimization'],
      imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800&h=600',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="pt-32 pb-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest rounded-full mb-6">Expert Solutions</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">Our Specialized <span className="text-indigo-600">Services</span></h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to succeed in the digital economy. We provide end-to-end services tailored to your specific goals and industry requirements.
          </p>
        </div>
      </section>

      {/* 2. Service Cards */}
      <section className="pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {allServices.map((service, idx) => (
              <div 
                key={idx} 
                className="flex flex-col bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] hover:border-indigo-100 transition-all duration-500 hover:-translate-y-3 group cursor-default relative overflow-hidden"
              >
                <div className={`absolute -top-24 -right-24 w-48 h-48 ${service.color} opacity-0 group-hover:opacity-5 blur-3xl rounded-full transition-opacity duration-700`}></div>
                
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-14 h-14 ${service.lightColor} rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    <div className={`${service.color.replace('bg-', 'text-')}`}>
                      {service.icon}
                    </div>
                  </div>
                  <div className={`w-12 h-1.5 rounded-full ${service.color} opacity-20 group-hover:opacity-100 group-hover:w-20 transition-all duration-500`}></div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-5 group-hover:text-indigo-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-slate-500 text-sm mb-10 leading-relaxed flex-grow">
                  {service.desc}
                </p>

                <div className="space-y-4 mb-10">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center text-sm text-slate-600 group-hover:text-slate-900 transition-colors duration-300">
                      <div className={`w-5 h-5 rounded-full ${service.lightColor} flex items-center justify-center mr-3 flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                        <svg className={`w-3 h-3 ${service.color.replace('bg-', 'text-')}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col space-y-3">
                  <Link 
                    to="/contact" 
                    className="group/btn flex items-center justify-center w-full py-4 px-6 rounded-2xl font-bold bg-slate-900 text-white hover:bg-indigo-600 transition-all duration-300 shadow-lg hover:shadow-indigo-100"
                  >
                    Get a Quote
                  </Link>
                  <a 
                    href={`#details-${service.id}`}
                    className="flex items-center justify-center w-full py-3 px-6 rounded-2xl font-semibold text-slate-600 hover:text-indigo-600 transition-colors duration-300 text-sm"
                  >
                    View Details
                    <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Deep Dive Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Service Deep Dive</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Learn more about our methodology and the tangible benefits we bring to every project.</p>
          </div>

          <div className="space-y-20 lg:space-y-32">
            {allServices.map((service, idx) => (
              <div 
                id={`details-${service.id}`} 
                key={idx} 
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 scroll-mt-32 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1">
                  <div className={`w-20 h-20 ${service.lightColor} ${service.color.replace('bg-', 'text-')} rounded-[2rem] flex items-center justify-center mb-8 shadow-sm`}>
                    {React.cloneElement(service.icon as React.ReactElement<any>, { className: "w-10 h-10" })}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{service.title}</h3>
                  <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                    {service.longDesc}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start">
                        <svg className={`w-5 h-5 ${service.color.replace('bg-', 'text-')} mt-1 mr-3 flex-shrink-0`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-slate-700 font-medium text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <Link 
                    to="/contact" 
                    className={`inline-flex items-center px-8 py-4 ${service.color} text-white font-bold rounded-2xl hover:brightness-110 transition-all shadow-xl shadow-slate-200`}
                  >
                    Inquire About {service.title}
                    <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
                
                <div className="flex-1 w-full lg:w-auto relative">
                  <div className={`absolute inset-0 ${service.color} opacity-5 rounded-[3rem] rotate-3 scale-105`}></div>
                  <div className="relative bg-white p-2 rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
                    <img 
                      src={service.imageUrl} 
                      alt={service.title} 
                      className="rounded-[2.5rem] w-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner with dynamic design */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 opacity-10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-600 opacity-10 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a tailor-made digital strategy?</h2>
              <p className="text-slate-400 text-lg max-w-2xl">Our consultants are ready to help you navigate your digital transformation journey with precision.</p>
            </div>
            <Link 
              to="/contact" 
              className="px-12 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-900/20 active:scale-95 whitespace-nowrap"
            >
              Start Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
