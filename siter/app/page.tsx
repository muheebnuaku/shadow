"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionRefs = useRef<Element[]>([]);

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Michael Rodriguez",
      company: "Urban Living Developers",
      text: "Outstanding workmanship and professionalism. Completed our commercial project two weeks ahead of schedule.",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah Johnson",
      company: "Heritage Homes",
      text: "The attention to detail in our home renovation was exceptional. Highly recommend their services.",
      rating: 5
    },
    {
      id: 3,
      name: "James Wilson",
      company: "Wilson Properties",
      text: "Reliable, transparent pricing, and quality results. Our go-to construction partner for all projects.",
      rating: 5
    }
  ];

  // Statistics data
  const stats = [
    { number: "15+", label: "Years Experience" },
    { number: "240+", label: "Projects Completed" },
    { number: "150+", label: "Happy Clients" },
    { number: "98%", label: "Satisfaction Rate" }
  ];

  // Process steps
  const processSteps = [
    { step: "01", title: "Consultation", description: "We discuss your vision, requirements, and budget to create a detailed project plan." },
    { step: "02", title: "Planning & Design", description: "Our team creates detailed blueprints and 3D renderings to visualize your project." },
    { step: "03", title: "Construction", description: "Skilled craftsmen bring your vision to life with quality materials and precision." },
    { step: "04", title: "Final Walkthrough", description: "We ensure every detail meets your expectations before project completion." }
  ];

  // Why choose us features
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Licensed & Insured",
      description: "Fully licensed, bonded, and insured for your peace of mind and protection."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "On-Time Completion",
      description: "We respect your time and deliver projects within agreed timelines."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Quality Craftsmanship",
      description: "Decades of experience delivering exceptional quality in every project."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Custom Solutions",
      description: "Tailored approaches to meet your specific needs and vision."
    }
  ];

  // Services with icons
  const services = [
    {
      icon: "🏠",
      title: "Residential Construction",
      description: "Custom homes, additions and remodeling tailored to your needs."
    },
    {
      icon: "🏢",
      title: "Commercial Builds",
      description: "Offices, retail and industrial construction with regulatory experience."
    },
    {
      icon: "🔨",
      title: "Renovations",
      description: "Kitchen, bathroom and full-property renovations with attention to detail."
    },
    {
      icon: "📊",
      title: "Project Management",
      description: "End-to-end management to keep projects on schedule and on budget."
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: Element | null) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 font-sans overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-100 dark:bg-orange-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200 dark:bg-orange-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-1/4 w-80 h-80 bg-orange-300 dark:bg-orange-700 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white dark:bg-zinc-900 z-50 border-b border-zinc-200 dark:border-zinc-800 transition-all duration-300">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-orange-600 flex items-center justify-center text-white font-bold shadow-lg transition-transform hover:scale-105">
              C
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
              ConstructPro
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden gap-8 md:flex items-center text-sm font-medium">
            <Link href="/services" className="hover:text-orange-600 transition-colors duration-300">Services</Link>
            <a onClick={() => setMobileOpen(false)} href="#projects" className="hover:text-orange-600 transition-colors duration-300">Projects</a>
            <a onClick={() => setMobileOpen(false)} href="#process" className="hover:text-orange-600 transition-colors duration-300">Process</a>
            <a onClick={() => setMobileOpen(false)} href="#testimonials" className="hover:text-orange-600 transition-colors duration-300">Testimonials</a>
            <Link href="/quote" className="rounded-lg bg-orange-600 px-6 py-2.5 text-white font-semibold shadow-lg hover:bg-orange-700 transform hover:-translate-y-0.5 transition-all duration-300">
              Get a Quote
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((s) => !s)}
              className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
            >
              {mobileOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-zinc-900 dark:text-zinc-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-zinc-900 dark:text-zinc-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile slide-in panel (glassmorphism) */}
        <div className="md:hidden">
          {/* Slide-in aside panel (no overlay; increased glass opacity to 90%) */}
          <aside
            role="dialog"
            aria-modal={mobileOpen}
            className={`fixed top-0 left-0 h-full w-72 sm:w-80 z-[60] transform transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="h-full flex flex-col bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-orange-600 flex items-center justify-center text-white font-bold">C</div>
                  <div className="font-bold">ConstructPro</div>
                </div>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-900 dark:text-zinc-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="flex flex-col gap-4">
                <Link href="/services" onClick={() => setMobileOpen(false)} className="py-2 font-medium hover:text-orange-600">Services</Link>
                <a onClick={() => setMobileOpen(false)} href="#projects" className="py-2 font-medium hover:text-orange-600">Projects</a>
                <a onClick={() => setMobileOpen(false)} href="#process" className="py-2 font-medium hover:text-orange-600">Process</a>
                <a onClick={() => setMobileOpen(false)} href="#testimonials" className="py-2 font-medium hover:text-orange-600">Testimonials</a>
              </nav>

              <div className="mt-auto">
                <Link href="/quote" onClick={() => setMobileOpen(false)} className="block text-center rounded-lg bg-orange-600 text-white py-3 font-semibold">Get a Quote</Link>
              </div>
            </div>
          </aside>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32">
        <div className="mx-auto max-w-7xl px-6 flex flex-col gap-16 md:flex-row md:items-center md:justify-between">
          <div className="md:w-1/2 space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-black leading-tight bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
                Building Your Vision with{" "}
                <span className="bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
                  Precision
                </span>
              </h1>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                We deliver exceptional commercial and residential construction, renovation, and project management services. 
                Experience, quality, and transparency in every project.
              </p>
            </div>
            <div className="flex flex-row gap-3 sm:gap-4">
              <Link 
                href="/quote" 
                className="group relative flex-1 sm:flex-none rounded-xl bg-orange-600 px-4 sm:px-8 py-4 text-white font-semibold text-sm sm:text-base text-center shadow-2xl hover:shadow-orange-500/25 transition-all duration-500 transform hover:-translate-y-1 hover:scale-105 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-700 group-hover:from-orange-700 group-hover:to-orange-800 transition-all duration-500"></div>
                <span className="relative">Request Free Quote</span>
              </Link>
              <Link 
                href="/services" 
                className="group flex-1 sm:flex-none rounded-xl border-2 border-zinc-300 dark:border-zinc-700 px-4 sm:px-8 py-4 font-semibold text-sm sm:text-base text-center transition-all duration-500 transform hover:-translate-y-1 hover:border-orange-600"
              >
                <span className="bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent group-hover:from-orange-600 group-hover:to-orange-800">
                  Our Services
                </span>
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-600 to-orange-800 rounded-2xl blur-lg opacity-30"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-700">
                <Image
                  src="/construction.jpg"
                  alt="Construction Showcase"
                  width={1400}
                  height={800}
                  priority
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-zinc-50 dark:bg-zinc-800">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                ref={addToRefs}
                className="text-center opacity-0 translate-y-8 transition-all duration-700 ease-out"
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 font-medium mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              Why Choose ConstructPro
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              We combine decades of experience with innovative solutions to deliver exceptional results for every client.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                ref={addToRefs}
                className="group bg-white dark:bg-zinc-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl border border-zinc-200 dark:border-zinc-700 opacity-0 translate-y-8 transition-all duration-700 ease-out transform hover:-translate-y-2"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform duration-300 mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-zinc-900 dark:text-white">{feature.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-zinc-50 dark:bg-zinc-800">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              Comprehensive construction solutions tailored to your unique needs and vision.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                ref={addToRefs}
                className="group bg-white dark:bg-zinc-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-zinc-200 dark:border-zinc-700 opacity-0 translate-y-8 transition-all duration-700 ease-out transform hover:-translate-y-2"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="text-3xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-zinc-900 dark:text-white">{service.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              Our Process
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              A streamlined approach ensuring your project runs smoothly from concept to completion.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div
                key={index}
                ref={addToRefs}
                className="group relative bg-white dark:bg-zinc-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl border border-zinc-200 dark:border-zinc-700 opacity-0 translate-y-8 transition-all duration-700 ease-out transform hover:-translate-y-2"
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {step.step}
                </div>
                <h3 className="text-2xl font-bold mb-4 mt-4 text-zinc-900 dark:text-white">{step.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-12 md:py-20 bg-zinc-50 dark:bg-zinc-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 md:mb-6 bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              Client Testimonials
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto px-4">
              Hear what our clients have to say about their experience working with us.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
              <div className="relative min-h-[320px] sm:min-h-[280px] md:min-h-[240px]">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className={`absolute inset-0 p-6 sm:p-8 md:p-10 flex flex-col transition-all duration-500 ease-in-out ${
                      index === activeTestimonial
                        ? "opacity-100 translate-x-0 pointer-events-auto"
                        : index < activeTestimonial
                        ? "opacity-0 -translate-x-8 pointer-events-none"
                        : "opacity-0 translate-x-8 pointer-events-none"
                    }`}
                  >
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-orange-500 text-xl sm:text-2xl">★</span>
                      ))}
                    </div>
                    <p className="text-base sm:text-lg md:text-xl text-zinc-700 dark:text-zinc-300 italic mb-6 leading-relaxed flex-grow">
                      "{testimonial.text}"
                    </p>
                    <div>
                      <div className="font-bold text-base sm:text-lg text-zinc-900 dark:text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-2 sm:gap-3 py-6 border-t border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    aria-label={`View testimonial ${index + 1}`}
                    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                      index === activeTestimonial
                        ? "bg-orange-600 scale-125"
                        : "bg-zinc-300 dark:bg-zinc-600 hover:bg-orange-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="bg-gradient-to-r from-orange-600 to-orange-800 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Get a free consultation and quote for your construction project. Let's build something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/quote" 
                className="group bg-white text-orange-600 px-8 py-4 rounded-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-105"
              >
                Start Your Project
              </Link>
              <a 
                href="tel:+1234567890" 
                className="group border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-1"
              >
                Call Now: +1 (234) 567-890
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-zinc-900 text-zinc-300 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-orange-600 flex items-center justify-center text-white font-bold">
                  C
                </div>
                <span className="text-xl font-bold text-white">ConstructPro</span>
              </div>
              <p className="text-zinc-400 leading-relaxed">
                Building excellence through quality craftsmanship, innovative solutions, and unwavering commitment to client satisfaction.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white">Quick Links</h4>
              <div className="space-y-2">
                <Link href="/services" className="block hover:text-orange-400 transition-colors duration-300">Services</Link>
                <a href="#projects" className="block hover:text-orange-400 transition-colors duration-300">Projects</a>
                <a href="#process" className="block hover:text-orange-400 transition-colors duration-300">Our Process</a>
                <a href="#testimonials" className="block hover:text-orange-400 transition-colors duration-300">Testimonials</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white">Contact Info</h4>
              <div className="space-y-3">
                <p className="flex items-center gap-3">
                  <span className="text-orange-500">✉</span>
                  <a href="mailto:info@construction.example" className="hover:text-orange-400 transition-colors duration-300">
                    info@constructpro.com
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-orange-500">📞</span>
                  <a href="tel:+1234567890" className="hover:text-orange-400 transition-colors duration-300">
                    +1 (234) 567-890
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-orange-500">📍</span>
                  123 Construction Ave, Build City
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white">Business Hours</h4>
              <div className="space-y-2 text-zinc-400">
                <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                <p>Saturday: 9:00 AM - 2:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-zinc-800 mt-12 pt-8 text-center text-zinc-500">
            <p>© {new Date().getFullYear()} ConstructPro. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </main>
  );
}