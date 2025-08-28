import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import {
  Car,
  Phone,
  MapPin,
  Clock,
  Star,
  Shield,
  Users,
  CheckCircle,
  Plane,
  MessageCircle,
  Award,
  Heart,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';

// Lazy load non-critical components to reduce initial bundle size
const SEOSection = lazy(() => import('../components/home/SEOSection'));
const ContactSection = lazy(() => import('../components/home/ContactSection'));

import ServiceCard from '../components/home/ServiceCard';
import TestimonialCard from '../components/home/TestimonialCard';
import { useTranslation } from '../components/LanguageProvider';

export default function Home() {
  const { t } = useTranslation();

  // Simplified meta data to reduce processing
  const seoData = useMemo(() => ({
    title: t('home.meta.ogTitle'),
    description: t('home.meta.ogDescription'),
    keywords: t('home.meta.keywords')
  }), [t]);

  // Defer meta tag setting to avoid blocking initial render
  useEffect(() => {
    const setMeta = (name, content, property = false) => {
      const selector = `meta[${property ? 'property' : 'name'}="${name}"]`;
      let meta = document.querySelector(selector);
      if (!meta) {
        meta = document.createElement('meta');
        meta[property ? 'property' : 'name'] = name;
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Use requestIdleCallback to defer meta tag setting
    if (window.requestIdleCallback) {
      window.requestIdleCallback(() => {
        document.title = seoData.title;
        setMeta('description', seoData.description);
        setMeta('keywords', seoData.keywords);
        setMeta('og:title', seoData.title, true);
        setMeta('og:description', seoData.description, true);
        setMeta('og:url', 'https://taxibr.be', true);
        setMeta('og:image', 'https://images.unsplash.com/photo-1590497002824-a87e59686c12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', true);
        setMeta('og:type', 'website', true);
      });
    } else {
      // Fallback for older browsers
      setTimeout(() => {
        document.title = seoData.title;
        setMeta('description', seoData.description);
        setMeta('keywords', seoData.keywords);
        setMeta('og:title', seoData.title, true);
        setMeta('og:description', seoData.description, true);
        setMeta('og:url', 'https://taxibr.be', true);
        setMeta('og:image', 'https://images.unsplash.com/photo-1590497002824-a87e59686c12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', true);
        setMeta('og:type', 'website', true);
      }, 100);
    }
  }, [seoData]);

  // Simplified services calculation
  const services = useMemo(() => {
    const serviceCards = t('home.serviceCards', { returnObjects: true }) || [];
    const iconMap = [Car, Plane, Plane, Users, Award, Shield];
    const colorMap = [
      "bg-emerald-50 border-emerald-200",
      "bg-blue-50 border-blue-200", 
      "bg-purple-50 border-purple-200",
      "bg-orange-50 border-orange-200",
      "bg-amber-50 border-amber-200",
      "bg-red-50 border-red-200"
    ];

    return serviceCards.map((card, index) => ({
      ...card,
      icon: iconMap[index] || Car,
      color: colorMap[index] || "bg-gray-50 border-gray-200"
    })).filter(service => service.title);
  }, [t]);

  const testimonials = useMemo(() => {
    return t('home.testimonials', { returnObjects: true }) || [];
  }, [t]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Simplified schema markup */}
      <script type="application/ld+json">
        {`{"@context":"https://schema.org","@type":"LocalBusiness","name":"Taxi Bruxelles Reservation","description":"Service de taxi premium à Bruxelles, navettes aéroport Zaventem et Charleroi, transport dans toute la Belgique","url":"https://taxibr.be","telephone":"+3228444434","address":{"@type":"PostalAddress","addressLocality":"Bruxelles","addressCountry":"BE"},"geo":{"@type":"GeoCoordinates","latitude":"50.8503","longitude":"4.3517"},"openingHours":"Mo-Su 00:00-23:59","serviceArea":["Bruxelles","Zaventem","Charleroi","Belgique"],"priceRange":"€€","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"1247"}}`}
      </script>

      {/* Simplified Trust Banner */}
      <div className="bg-emerald-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-6 text-sm font-medium">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span>Agréé par la Région Bruxelloise</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Star className="w-4 h-4" />
            <span>+35 ans d'expérience</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>+10,000 clients satisfaits</span>
          </div>
        </div>
      </div>

      {/* Simplified floating buttons with reduced animations */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
        <a href="tel:+3228444434" aria-label="Appeler maintenant">
          <button className="bg-emerald-600 hover:bg-emerald-700 shadow-lg w-14 h-14 rounded-full p-0 transition-colors duration-200 text-white">
            <Phone className="w-5 h-5 mx-auto" />
          </button>
        </a>
        <a
          href="https://wa.me/3228444434?text=Bonjour,%20j'aimerais%20réserver%20un%20taxi.%20Pouvez-vous%20me%20donner%20plus%20d'informations%20?"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp">
          <button className="bg-green-600 hover:bg-green-700 shadow-lg w-14 h-14 rounded-full p-0 transition-colors duration-200 text-white">
            <MessageCircle className="w-5 h-5 mx-auto" />
          </button>
        </a>
      </div>

      {/* Simplified hero section - reduced animations */}
      <section className="relative bg-gradient-to-br from-slate-900 via-gray-800 to-emerald-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                <span className="text-white">{t('home.hero.titlePart1')}</span>
                <span className="text-emerald-400">{t('home.hero.titlePart2')}</span>
              </h1>
              <h2 className="text-xl text-gray-100 mb-8 leading-relaxed">
                {t('home.hero.subtitle')}
              </h2>

              {/* Simplified phone display */}
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 mb-8 border-2 border-emerald-400/40 shadow-2xl">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-3 text-gray-200">
                    <Clock className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm font-semibold">{t('home.hero.serviceHours')}</span>
                  </div>
                  <p className="text-gray-200 text-sm mb-3 font-medium">{t('home.hero.forReservations')}</p>
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="bg-emerald-500/30 p-3 rounded-lg border border-emerald-400/50">
                      <Phone className="w-6 h-6 text-emerald-300" />
                    </div>
                    <a href="tel:+3228444434" className="hover:scale-105 transition-transform duration-200">
                      <span className="text-4xl font-bold text-white tracking-wide hover:text-emerald-300 transition-colors">
                        +32 2 844 44 34
                      </span>
                    </a>
                  </div>
                  <p className="text-emerald-300 text-sm font-semibold">{t('home.hero.immediateResponse')}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a href="tel:+3228444434" className="w-full sm:flex-1 lg:flex-initial">
                  <button className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-4 text-lg rounded-xl shadow-2xl transition-colors duration-200">
                    <Phone className="w-5 h-5 mr-2 inline-block" />
                    {t('home.hero.buttonCallLong')}
                  </button>
                </a>
                <a
                  href="https://wa.me/3228444434?text=Bonjour,%20j'aimerais%20réserver%20un%20taxi.%20Pouvez-vous%20me%20donner%20plus%20d'informations%20?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 lg:flex-initial">
                  <button className="w-full sm:w-auto bg-white/15 hover:bg-white/25 border-2 border-white/40 text-white font-semibold px-8 py-4 text-lg rounded-xl backdrop-blur-sm transition-colors duration-200">
                    <MessageCircle className="w-5 h-5 mr-2 inline-block" />
                    {t('home.hero.buttonWhatsappLong')}
                  </button>
                </a>
              </div>
            </div>

            <div className="relative justify-center hidden lg:flex">
              <div className="relative">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/11d494be7_patrick-c-freyer-qHTBlOyMljs-unsplash.jpg"
                  alt={t('home.hero.imageAlt')}
                  className="relative rounded-2xl shadow-2xl w-96 h-96 object-cover border-4 border-white/30"
                  loading="lazy"
                  decoding="async" />

                <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-2xl border border-white/50">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex gap-1">
                      {Array(5).fill(0).map((_, i) =>
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      )}
                    </div>
                    <span className="font-bold text-gray-900 text-base">{t('home.hero.rating')}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{t('home.hero.verifiedReviews')}</p>
                  <div className="flex items-center gap-2 text-xs text-green-600">
                    <Shield className="w-3 h-3" />
                    <span className="font-semibold">{t('home.hero.certifiedInsured')}</span>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 bg-emerald-600 text-white rounded-full p-3 shadow-xl">
                  <div className="text-center">
                    <CheckCircle className="w-5 h-5 mx-auto mb-1" />
                    <div className="text-xs font-bold">{t('home.hero.licensed')}</div>
                    <div className="text-xs">{t('home.hero.year')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Quick Actions Bar */}
      <div className="lg:hidden sticky top-16 bg-white/98 backdrop-blur-sm border-b border-gray-200 z-30 px-4 py-3 shadow-sm">
        <div className="flex gap-2">
          <a href="tel:+3228444434" className="flex-1">
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 font-semibold py-2.5 rounded-lg shadow-md text-sm text-white">
              <Phone className="w-4 h-4 mr-1 inline-block" />
              {t('home.mobileActions.call')}
            </button>
          </a>
          <a
            href="https://wa.me/3228444434?text=Bonjour,%20j'aimerais%20réserver%20un%20taxi.%20Pouvez-vous%20me%20donner%20plus%20d'informations%20?"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1">
            <button className="w-full border border-green-600 text-green-600 hover:bg-green-50 font-semibold py-2.5 rounded-lg shadow-md text-sm">
              <MessageCircle className="w-4 h-4 mr-1 inline-block" />
              {t('home.mobileActions.whatsapp')}
            </button>
          </a>
        </div>
      </div>

      {/* Trust Indicators Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                <Shield className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">100%</div>
              <div className="text-sm text-gray-600">Assuré & Agréé</div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">10K+</div>
              <div className="text-sm text-gray-600">Clients satisfaits</div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-3">
                <Star className="w-8 h-8 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">4.9/5</div>
              <div className="text-sm text-gray-600">Note moyenne</div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">35+</div>
              <div className="text-sm text-gray-600">Années d'expérience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="taxi-bruxelles" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('home.services.title')}</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              {t('home.services.description')}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) =>
            <ServiceCard key={`service-${index}`} service={service} />
            )}
          </div>

          {/* Lazy load SEO section */}
          <Suspense fallback={<div className="h-40 bg-gray-50 rounded-lg animate-pulse"></div>}>
            <SEOSection />
          </Suspense>
        </div>
      </section>

      {/* Certifications & Partnerships Section */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('home.certificationsSection.title')}</h2>
            <p className="text-lg text-gray-600">{t('home.certificationsSection.description')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-5 shadow-lg text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{t('home.certificationsSection.card1.title')}</h3>
              <p className="text-sm text-gray-600 mb-3">
                {t('home.certificationsSection.card1.text')}
              </p>
              <div className="text-sm text-emerald-600 font-semibold">{t('home.certificationsSection.card1.license')}</div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{t('home.certificationsSection.card2.title')}</h3>
              <p className="text-sm text-gray-600 mb-3">
                Couverture complète pour les passagers.
              </p>
              <div className="text-sm text-blue-600 font-semibold">{t('home.certificationsSection.card2.insurance')}</div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{t('home.certificationsSection.card3.title')}</h3>
              <p className="text-sm text-gray-600 mb-3">
                {t('home.certificationsSection.card3.text')}
              </p>
              <div className="text-sm text-purple-600 font-semibold">{t('home.certificationsSection.card3.training')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Specific Section */}
      <section id="zones-service" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('home.serviceZonesSection.title')}</h2>
            <p className="text-xl text-gray-600 mb-6">
              {t('home.serviceZonesSection.description')}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-5 shadow-lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{t('home.serviceZonesSection.card1.title')}</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {t('home.serviceZonesSection.card1.areas')?.map((area, i) => <li key={i}>• {area}</li>)}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Plane className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{t('home.serviceZonesSection.card2.title')}</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {t('home.serviceZonesSection.card2.areas')?.map((area, i) => <li key={i}>• {area}</li>)}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Car className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{t('home.serviceZonesSection.card3.title')}</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {t('home.serviceZonesSection.card3.areas')?.map((area, i) => <li key={i}>• {area}</li>)}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{t('home.serviceZonesSection.card4.title')}</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {t('home.serviceZonesSection.card4.areas')?.map((area, i) => <li key={i}>• {area}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center lg:text-left">
                {t('home.aboutSection.title')}
              </h3>
              <p className="text-base text-gray-600 mb-6 text-center lg:text-left">
                {t('home.aboutSection.description')}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="bg-emerald-100 p-2.5 rounded-lg flex-shrink-0">
                    <Zap className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-base">{t('home.aboutSection.feature1.title')}</h4>
                    <p className="text-gray-600 text-sm">{t('home.aboutSection.feature1.subtitle')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-emerald-100 p-2.5 rounded-lg flex-shrink-0">
                    <Heart className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-base">{t('home.aboutSection.feature2.title')}</h4>
                    <p className="text-gray-600 text-sm">{t('home.aboutSection.feature2.subtitle')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-emerald-100 p-2.5 rounded-lg flex-shrink-0">
                    <Shield className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-base">{t('home.aboutSection.feature3.title')}</h4>
                    <p className="text-gray-600 text-sm">{t('home.aboutSection.feature3.subtitle')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-emerald-100 p-2.5 rounded-lg flex-shrink-0">
                    <Award className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-base">{t('home.aboutSection.feature4.title')}</h4>
                    <p className="text-gray-600 text-sm">{t('home.aboutSection.feature4.subtitle')}</p>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-4">
                <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-2 text-lg">
                  <CheckCircle className="w-4 h-4" />
                  {t('home.aboutSection.guaranteeTitle')}
                </h4>
                <p className="text-emerald-700 text-base">
                  {t('home.aboutSection.guaranteeText')}
                </p>
              </div>

              <div className="text-center lg:text-left">
                <a href="tel:+3228444434">
                  <button className="bg-emerald-600 hover:bg-emerald-700 px-6 py-3 text-base rounded-xl text-white font-bold">
                    <Phone className="w-4 h-4 mr-2 inline-block" />
                    {t('home.aboutSection.buttonDiscover')}
                  </button>
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Star className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">{t('home.aboutSection.satisfactionCard.title')}</h4>
                  <p className="text-gray-600 text-base">{t('home.aboutSection.satisfactionCard.subtitle')}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center mb-6">
                  <div>
                    <div className="text-xl font-bold text-emerald-600">35+</div>
                    <div className="text-sm text-gray-600">{t('home.aboutSection.satisfactionCard.yearsExperience')}</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-emerald-600">50K+</div>
                    <div className="text-sm text-gray-600">{t('home.aboutSection.satisfactionCard.tripsDone')}</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-emerald-600">24/7</div>
                    <div className="text-sm text-gray-600">{t('home.aboutSection.satisfactionCard.serviceAvailable')}</div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-3">
                  <p className="text-xs text-gray-500 text-center mb-1">{t('home.aboutSection.satisfactionCard.companyRegistered')}</p>
                  <div className="text-center">
                    <div className="text-sm font-semibold text-gray-700">{t('home.aboutSection.satisfactionCard.companyName')}</div>
                    <div className="text-xs text-gray-500">{t('home.aboutSection.satisfactionCard.companyID')}</div>
                    <div className="text-xs text-gray-500">{t('home.aboutSection.satisfactionCard.companyLocation')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">{t('home.testimonialsSection.title')}</h3>
            <p className="text-xl text-gray-600">{t('home.testimonialsSection.description')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) =>
            <TestimonialCard key={`testimonial-${index}`} testimonial={testimonial} />
            )}
          </div>
        </div>
      </section>

      {/* Lazy load Contact Section */}
      <Suspense fallback={<div className="h-96 bg-emerald-900 animate-pulse"></div>}>
        <ContactSection />
      </Suspense>
    </div>);

}