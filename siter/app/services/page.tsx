"use client";

import Link from "next/link";
import { useState } from "react";

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      id: "residential",
      icon: "🏠",
      title: "Residential Construction",
      tagline: "Building Dreams into Reality",
      description: "From custom homes to renovations, we create living spaces that reflect your unique style and needs.",
      features: [
        "Custom Home Building",
        "Home Additions & Extensions",
        "Kitchen & Bathroom Remodeling",
        "Basement Finishing",
        "Garage Construction",
        "Outdoor Living Spaces"
      ],
      benefits: [
        "Personalized design consultation",
        "High-quality craftsmanship",
        "Energy-efficient solutions",
        "Warranty on all work"
      ],
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop"
    },
    {
      id: "commercial",
      icon: "🏢",
      title: "Commercial Builds",
      tagline: "Constructing Success",
      description: "Professional commercial construction services for offices, retail spaces, and industrial facilities.",
      features: [
        "Office Buildings",
        "Retail Spaces",
        "Industrial Facilities",
        "Restaurant & Hospitality",
        "Medical Facilities",
        "Tenant Improvements"
      ],
      benefits: [
        "ADA compliance expertise",
        "Minimal business disruption",
        "Code compliance guaranteed",
        "Fast-track scheduling options"
      ],
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop"
    },
    {
      id: "renovation",
      icon: "🔨",
      title: "Renovations & Remodeling",
      tagline: "Transforming Spaces",
      description: "Breathe new life into your property with our comprehensive renovation and remodeling services.",
      features: [
        "Full Property Renovations",
        "Interior Redesign",
        "Exterior Upgrades",
        "Structural Modifications",
        "Historic Restoration",
        "Green Renovations"
      ],
      benefits: [
        "3D visualization before construction",
        "Phased renovation options",
        "Minimal disruption approach",
        "Budget-friendly solutions"
      ],
      image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&auto=format&fit=crop"
    },
    {
      id: "project-management",
      icon: "📊",
      title: "Project Management",
      tagline: "Expertise You Can Trust",
      description: "End-to-end project management ensuring your construction project stays on time and within budget.",
      features: [
        "Complete Project Oversight",
        "Budget Management",
        "Timeline Coordination",
        "Vendor & Subcontractor Management",
        "Quality Control",
        "Permit & Compliance"
      ],
      benefits: [
        "Single point of contact",
        "Real-time project updates",
        "Risk mitigation strategies",
        "Cost optimization"
      ],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop"
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Initial Consultation",
      description: "We meet to discuss your vision, requirements, and budget."
    },
    {
      number: "02",
      title: "Design & Planning",
      description: "Our team creates detailed plans and 3D renderings for your approval."
    },
    {
      number: "03",
      title: "Permits & Approvals",
      description: "We handle all necessary permits and regulatory requirements."
    },
    {
      number: "04",
      title: "Construction",
      description: "Skilled craftsmen bring your project to life with precision."
    },
    {
      number: "05",
      title: "Quality Inspection",
      description: "Thorough inspection to ensure everything meets our high standards."
    },
    {
      number: "06",
      title: "Final Handover",
      description: "Project completion with warranty and ongoing support."
    }
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white dark:bg-zinc-900 z-50 border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-orange-600 flex items-center justify-center text-white font-bold shadow-lg">
              C
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
              ConstructPro
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-orange-600 transition-colors">Home</Link>
            <Link href="/services" className="text-sm font-medium text-orange-600">Services</Link>
            <Link href="/quote" className="rounded-lg bg-orange-600 px-6 py-2.5 text-white font-semibold hover:bg-orange-700 transition">
              Get a Quote
            </Link>
          </nav>
          <Link 
            href="/"
            className="md:hidden text-sm font-medium hover:text-orange-600 transition-colors"
          >
            ← Home
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 bg-gradient-to-br from-zinc-50 to-orange-50/30 dark:from-zinc-900 dark:to-orange-900/10">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto mb-8">
            Comprehensive construction solutions tailored to bring your vision to life. From concept to completion, we deliver excellence in every project.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 bg-white dark:bg-zinc-800 px-4 py-2 rounded-full shadow">
              <span className="text-orange-600 font-bold">✓</span>
              <span className="text-sm">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 bg-white dark:bg-zinc-800 px-4 py-2 rounded-full shadow">
              <span className="text-orange-600 font-bold">✓</span>
              <span className="text-sm">15+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2 bg-white dark:bg-zinc-800 px-4 py-2 rounded-full shadow">
              <span className="text-orange-600 font-bold">✓</span>
              <span className="text-sm">240+ Projects Completed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="group bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <div className="text-4xl mb-2">{service.icon}</div>
                    <h3 className="text-2xl font-bold text-white mb-1">{service.title}</h3>
                    <p className="text-orange-400 font-medium">{service.tagline}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-bold mb-3 text-zinc-900 dark:text-white">What We Offer:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="text-orange-600 text-sm mt-0.5">▸</span>
                          <span className="text-sm text-zinc-700 dark:text-zinc-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-zinc-200 dark:border-zinc-700 pt-4">
                    <h4 className="font-bold mb-3 text-zinc-900 dark:text-white">Key Benefits:</h4>
                    <div className="space-y-2">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-orange-600 rounded-full" />
                          <span className="text-sm text-zinc-700 dark:text-zinc-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/quote"
                    className="mt-6 w-full flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-6 py-3 text-white font-semibold hover:bg-orange-700 transition group"
                  >
                    Get Started
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 bg-zinc-50 dark:bg-zinc-800">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              Our Process
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              A streamlined approach ensuring your project runs smoothly from concept to completion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="relative bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-xl transition-shadow"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-3 mt-4 text-zinc-900 dark:text-white">{step.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="bg-gradient-to-r from-orange-600 to-orange-800 rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg sm:text-xl mb-8 opacity-90">
              Let's discuss your construction needs and create something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/quote" 
                className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                Request Free Quote
              </Link>
              <a 
                href="tel:+1234567890" 
                className="border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all transform hover:-translate-y-1"
              >
                Call: +1 (234) 567-890
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
