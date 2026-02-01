'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Home, Building2, Palette, PaintBucket, Brush, Wallpaper, ArrowRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import CurvedUnderline from './CurvedUnderline';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const { currentTheme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);

  const services = [
    {
      icon: Home,
      title: 'Interior Painting',
      description: 'Transform your indoor spaces with premium finishes and expert color matching.',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=500',
      features: ['Living Rooms', 'Bedrooms', 'Kitchens', 'Bathrooms'],
    },
    {
      icon: Building2,
      title: 'Exterior Painting',
      description: 'Weather-resistant coatings that protect and beautify your property for years.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500',
      features: ['Siding', 'Trim', 'Decks', 'Fences'],
    },
    {
      icon: Palette,
      title: 'Color Consultation',
      description: 'Expert guidance to find the perfect palette that reflects your style and vision.',
      image: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?q=80&w=500',
      features: ['Trend Analysis', 'Custom Palettes', 'Sample Testing', 'Digital Preview'],
    },
    {
      icon: PaintBucket,
      title: 'Commercial Painting',
      description: 'Professional services for offices, retail spaces, and industrial facilities.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=500',
      features: ['Offices', 'Retail', 'Restaurants', 'Warehouses'],
    },
    {
      icon: Brush,
      title: 'Cabinet Refinishing',
      description: 'Revitalize your kitchen with professional cabinet painting and refinishing.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=500',
      features: ['Kitchen Cabinets', 'Bathroom Vanities', 'Built-ins', 'Furniture'],
    },
    {
      icon: Wallpaper,
      title: 'Specialty Finishes',
      description: 'Unique textures and decorative techniques for distinctive spaces.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=500',
      features: ['Faux Finishes', 'Murals', 'Wallpaper', 'Texture'],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.services-header',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-header',
            start: 'top 85%',
          },
        }
      );

      // Cards stagger animation
      gsap.fromTo(
        '.service-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%',
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: currentTheme.colors.cardBg }}
    >
      {/* Background Decoration */}
      <div
        className="absolute top-0 left-0 w-full h-24 opacity-50"
        style={{
          background: `linear-gradient(180deg, ${currentTheme.colors.lightBg} 0%, transparent 100%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="services-header text-center mb-16 lg:mb-20">
          <span
            className="inline-block font-body text-sm font-semibold tracking-wider uppercase mb-4"
            style={{ color: currentTheme.colors.secondary }}
          >
            What We Offer
          </span>
          <h2
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: currentTheme.colors.heading }}
          >
            Our Premium Services
          </h2>
          <CurvedUnderline width="180" className="mx-auto mb-6" />
          <p
            className="font-body text-lg max-w-2xl mx-auto"
            style={{ color: currentTheme.colors.body }}
          >
            From residential refresh to commercial transformation, we deliver exceptional 
            painting services tailored to your unique needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group relative rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl"
              style={{
                backgroundColor: currentTheme.colors.lightBg,
                border: `1px solid ${currentTheme.colors.border}`,
              }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-70"
                  style={{
                    background: `linear-gradient(180deg, transparent 0%, ${currentTheme.colors.primary}90 100%)`,
                    opacity: 0.6,
                  }}
                />
                {/* Icon Badge */}
                <div
                  className="absolute top-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${currentTheme.colors.secondary}e0`,
                  }}
                >
                  <service.icon size={24} style={{ color: currentTheme.colors.ctaText }} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="font-heading text-xl font-semibold mb-3 transition-colors duration-300 group-hover:text-secondary"
                  style={{ color: currentTheme.colors.heading }}
                >
                  {service.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed mb-4"
                  style={{ color: currentTheme.colors.body }}
                >
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.features.map((feature, i) => (
                    <span
                      key={i}
                      className="font-body text-xs px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `${currentTheme.colors.secondary}15`,
                        color: currentTheme.colors.secondary,
                      }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 font-body text-sm font-semibold transition-all duration-300 group/link"
                  style={{ color: currentTheme.colors.primary }}
                >
                  Learn More
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </Link>
              </div>

              {/* Hover Border Effect */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
                style={{
                  border: `2px solid ${currentTheme.colors.secondary}`,
                }}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 lg:mt-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-body font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{
              backgroundColor: currentTheme.colors.cta,
              color: currentTheme.colors.ctaText,
            }}
          >
            View All Services
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
