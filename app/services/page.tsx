'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Home,
  Building2,
  Palette,
  PaintBucket,
  Brush,
  Wallpaper,
  Check,
  ArrowRight,
  Star,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import CurvedUnderline from '@/components/CurvedUnderline';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesPage() {
  const { currentTheme } = useTheme();
  const pageRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      id: 'interior',
      icon: Home,
      title: 'Interior Painting',
      subtitle: 'Transform Your Indoor Spaces',
      description:
        'Our interior painting services bring new life to your home with expert color consultation, premium paints, and meticulous attention to detail. We handle everything from single rooms to complete home makeovers.',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800',
      features: [
        'Expert color matching & consultation',
        'Premium low-VOC & eco-friendly paints',
        'Detailed surface preparation',
        'Clean, professional workmanship',
        'Furniture protection & cleanup',
        '5-year warranty on all work',
      ],
      areas: ['Living Rooms', 'Bedrooms', 'Kitchens', 'Bathrooms', 'Hallways', 'Ceilings'],
      startingPrice: '$299',
    },
    {
      id: 'exterior',
      icon: Building2,
      title: 'Exterior Painting',
      subtitle: 'Protect & Beautify Your Property',
      description:
        'Weather-resistant exterior painting that protects your investment and enhances curb appeal. We use premium paints designed to withstand Vancouver\'s unique climate conditions.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800',
      features: [
        'Weather-resistant coatings',
        'Thorough power washing & prep',
        'Caulking & repair included',
        'UV-resistant premium paints',
        'Professional scaffolding setup',
        '7-year exterior warranty',
      ],
      areas: ['Siding', 'Trim & Fascia', 'Doors & Windows', 'Decks & Fences', 'Garages', 'Gutters'],
      startingPrice: '$1,499',
    },
    {
      id: 'commercial',
      icon: PaintBucket,
      title: 'Commercial Painting',
      subtitle: 'Professional Business Environments',
      description:
        'Minimize disruption to your business with our efficient commercial painting services. We work around your schedule to deliver stunning results without affecting your operations.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800',
      features: [
        'Flexible scheduling (nights/weekends)',
        'Minimal business disruption',
        'Safety compliant procedures',
        'Large project management',
        'Brand color matching',
        'Ongoing maintenance programs',
      ],
      areas: ['Offices', 'Retail Stores', 'Restaurants', 'Hotels', 'Warehouses', 'Medical Facilities'],
      startingPrice: 'Custom Quote',
    },
    {
      id: 'cabinets',
      icon: Brush,
      title: 'Cabinet Refinishing',
      subtitle: 'Kitchen & Bathroom Transformations',
      description:
        'Give your kitchen or bathroom a complete makeover without the cost of replacement. Our cabinet refinishing services deliver factory-quality results at a fraction of the price.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800',
      features: [
        'Factory-quality spray finish',
        'Complete degreasing & prep',
        'Door & hardware removal',
        'Custom color matching',
        'New hardware installation',
        '3-year cabinet warranty',
      ],
      areas: ['Kitchen Cabinets', 'Bathroom Vanities', 'Built-in Shelving', 'Entertainment Centers', 'Closet Systems', 'Furniture'],
      startingPrice: '$2,499',
    },
    {
      id: 'color',
      icon: Palette,
      title: 'Color Consultation',
      subtitle: 'Expert Design Guidance',
      description:
        'Not sure which colors to choose? Our certified color consultants help you find the perfect palette that reflects your style and complements your space.',
      image: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?q=80&w=800',
      features: [
        'In-home consultation',
        'Digital color visualization',
        'Current trend guidance',
        'Sample paint testing',
        'Coordination with décor',
        'Complimentary with projects',
      ],
      areas: ['Whole Home Palettes', 'Accent Walls', 'Exterior Schemes', 'Commercial Branding', 'Historic Colors', 'Modern Trends'],
      startingPrice: '$149',
    },
    {
      id: 'specialty',
      icon: Wallpaper,
      title: 'Specialty Finishes',
      subtitle: 'Unique & Artistic Applications',
      description:
        'Create one-of-a-kind spaces with our specialty finish services. From faux finishes to custom murals, we bring artistic vision to life on your walls.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800',
      features: [
        'Custom faux finishes',
        'Venetian plaster',
        'Decorative textures',
        'Wallpaper installation',
        'Custom murals & artwork',
        'Metallic & specialty paints',
      ],
      areas: ['Accent Walls', 'Feature Rooms', 'Entryways', 'Ceilings', 'Commercial Spaces', 'Restaurants & Hotels'],
      startingPrice: '$499',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(
        '.services-hero-content > *',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.3,
        }
      );

      // Service cards animation
      gsap.fromTo(
        '.service-detail-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%',
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} style={{ backgroundColor: currentTheme.colors.lightBg }}>
      {/* Hero Section */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${currentTheme.colors.primary} 0%, ${currentTheme.colors.darkBg} 100%)`,
        }}
      >
        {/* Background decoration */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: currentTheme.colors.secondary }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="services-hero-content max-w-3xl">
            <span
              className="inline-block font-body text-sm font-semibold tracking-wider uppercase mb-4"
              style={{ color: currentTheme.colors.secondary }}
            >
              Our Services
            </span>
            <h1
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
              style={{ color: currentTheme.colors.textOnDark }}
            >
              Premium Painting Services
            </h1>
            <CurvedUnderline width="200" className="mb-6" />
            <p
              className="font-body text-lg md:text-xl leading-relaxed mb-8"
              style={{ color: `${currentTheme.colors.textOnDark}cc` }}
            >
              From residential refresh to commercial transformation, we deliver exceptional 
              painting services tailored to your unique needs. Every project receives our 
              signature attention to detail.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-body font-semibold transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: currentTheme.colors.secondary,
                  color: currentTheme.colors.ctaText,
                }}
              >
                Get Free Quote
                <ArrowRight size={20} />
              </Link>
              <a
                href="tel:+16045551234"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-body font-semibold transition-all duration-300"
                style={{
                  backgroundColor: 'transparent',
                  color: currentTheme.colors.textOnDark,
                  border: `2px solid ${currentTheme.colors.textOnDark}50`,
                }}
              >
                Call (604) 555-1234
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="services-grid space-y-20">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`service-detail-card grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${currentTheme.colors.primary}30 0%, transparent 60%)`,
                      }}
                    />
                  </div>
                  {/* Price Badge */}
                  <div
                    className="absolute -bottom-6 -right-6 p-6 rounded-2xl shadow-xl"
                    style={{ backgroundColor: currentTheme.colors.secondary }}
                  >
                    <span
                      className="block font-body text-xs uppercase tracking-wider mb-1"
                      style={{ color: `${currentTheme.colors.ctaText}99` }}
                    >
                      Starting From
                    </span>
                    <span
                      className="block font-heading text-2xl font-bold"
                      style={{ color: currentTheme.colors.ctaText }}
                    >
                      {service.startingPrice}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${currentTheme.colors.secondary}20` }}
                  >
                    <service.icon size={32} style={{ color: currentTheme.colors.secondary }} />
                  </div>

                  <span
                    className="font-body text-sm font-semibold tracking-wider uppercase"
                    style={{ color: currentTheme.colors.secondary }}
                  >
                    {service.subtitle}
                  </span>
                  <h2
                    className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-4"
                    style={{ color: currentTheme.colors.heading }}
                  >
                    {service.title}
                  </h2>
                  <CurvedUnderline width="120" className="mb-6" />

                  <p
                    className="font-body text-base leading-relaxed mb-8"
                    style={{ color: currentTheme.colors.body }}
                  >
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ backgroundColor: `${currentTheme.colors.success}20` }}
                        >
                          <Check size={12} style={{ color: currentTheme.colors.success }} />
                        </div>
                        <span
                          className="font-body text-sm"
                          style={{ color: currentTheme.colors.body }}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Areas */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.areas.map((area, i) => (
                      <span
                        key={i}
                        className="px-4 py-1.5 rounded-full font-body text-xs font-medium"
                        style={{
                          backgroundColor: currentTheme.colors.cardBg,
                          color: currentTheme.colors.body,
                          border: `1px solid ${currentTheme.colors.border}`,
                        }}
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-body font-semibold transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: currentTheme.colors.cta,
                      color: currentTheme.colors.ctaText,
                    }}
                  >
                    Request Quote for {service.title}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className="py-20 lg:py-28"
        style={{ backgroundColor: currentTheme.colors.cardBg }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="inline-block font-body text-sm font-semibold tracking-wider uppercase mb-4"
              style={{ color: currentTheme.colors.secondary }}
            >
              Why Choose Us
            </span>
            <h2
              className="font-heading text-3xl md:text-4xl font-bold mb-4"
              style={{ color: currentTheme.colors.heading }}
            >
              The ProPaint Difference
            </h2>
            <CurvedUnderline width="160" className="mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Star, title: 'Quality Guaranteed', desc: '100% satisfaction or we make it right' },
              { icon: Check, title: 'Licensed & Insured', desc: 'Full coverage for your peace of mind' },
              { icon: Brush, title: 'Expert Craftsmen', desc: 'Trained professionals with 10+ years experience' },
              { icon: Palette, title: 'Premium Materials', desc: 'Only top-tier paints and supplies' },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: currentTheme.colors.lightBg,
                  border: `1px solid ${currentTheme.colors.border}`,
                }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: `${currentTheme.colors.secondary}20` }}
                >
                  <item.icon size={28} style={{ color: currentTheme.colors.secondary }} />
                </div>
                <h3
                  className="font-heading text-xl font-semibold mb-2"
                  style={{ color: currentTheme.colors.heading }}
                >
                  {item.title}
                </h3>
                <p
                  className="font-body text-sm"
                  style={{ color: currentTheme.colors.muted }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20 lg:py-28"
        style={{
          background: `linear-gradient(135deg, ${currentTheme.colors.primary} 0%, ${currentTheme.colors.darkBg} 100%)`,
        }}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{ color: currentTheme.colors.textOnDark }}
          >
            Ready to Start Your Project?
          </h2>
          <p
            className="font-body text-lg mb-10"
            style={{ color: `${currentTheme.colors.textOnDark}cc` }}
          >
            Get your free, no-obligation quote today. Our team is ready to bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-xl font-body font-bold text-lg transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: currentTheme.colors.secondary,
              color: currentTheme.colors.ctaText,
            }}
          >
            Get Your Free Estimate
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
}
