
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Plane, 
  Phone, 
  Clock, 
  Star,
  Shield,
  CheckCircle,
  Euro,
  Users,
  Navigation,
  MessageCircle,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from '../components/LanguageProvider';

export default function ZaventemPage() {
  const { t, isInitialized } = useTranslation();

  // SEO Meta tags
  useEffect(() => {
    if (isInitialized) {
      document.title = t('zaventem.meta.title');
      
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', t('zaventem.meta.description'));
    }
  }, [t, isInitialized]);

  // Don't render until language is initialized
  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  // Original raw data for service structure (keys and icons)
  const serviceDataRaw = [
    { key: 'departure', icon: Plane },
    { key: 'arrival', icon: Navigation },
    { key: 'group', icon: Users }
  ];

  // Retrieve translated service and pricing data
  const services = t('zaventem.services', { returnObjects: true }) || {};
  const pricing = t('zaventem.pricing', { returnObjects: true }) || {};

  // Augment serviceDataRaw with translated content from `services`
  const serviceData = serviceDataRaw.map(item => ({
    ...item,
    ...(services[item.key] || {}) 
  })).filter(item => item.title);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Schema.org structured data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Navette Aéroport Zaventem",
          "provider": {
            "@type": "LocalBusiness",
            "name": "Taxi Bruxelles Reservation",
            "telephone": "+3228444434",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Bruxelles",
              "addressCountry": "BE"
            }
          },
          "description": "Service de navette premium vers l'aéroport de Zaventem (BRU). Tarif fixe 45€, service 24h/24.",
          "serviceType": "Airport Shuttle Service",
          "areaServed": ["Bruxelles", "Zaventem", "BRU Airport"],
          "offers": {
            "@type": "Offer",
            "price": "45",
            "priceCurrency": "EUR",
            "description": "Tarif fixe Bruxelles ⇄ Aéroport Zaventem"
          }
        })}
      </script>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 text-white overflow-hidden py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 mb-4 sm:mb-6">
                <Plane className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-emerald-300" />
                <Badge className="bg-emerald-600 text-white px-2 py-1 sm:px-3 sm:py-1.5 lg:px-4 lg:py-2 text-xs sm:text-sm lg:text-base font-semibold">
                  {t('zaventem.hero.airportCode')}
                </Badge>
              </div>
              
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold leading-tight mb-3 sm:mb-4 lg:mb-6 px-2 sm:px-0">
                <span className="text-white">{t('zaventem.hero.titlePart1')}</span>
                <br />
                <span className="text-emerald-300">{t('zaventem.hero.titlePart2')}</span>
              </h1>
              
              <h2 className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-100 mb-4 sm:mb-6 lg:mb-8 leading-relaxed px-2 sm:px-0">
                {t('zaventem.hero.subtitle')}
              </h2>

              {/* Price Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="bg-white/20 backdrop-blur-lg rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 mb-4 sm:mb-6 lg:mb-8 border-2 border-emerald-400/40 mx-2 sm:mx-0"
              >
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 sm:gap-2 mb-2 sm:mb-3 lg:mb-4">
                    <Euro className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-emerald-300" />
                    <span className="text-xs sm:text-sm lg:text-base font-semibold text-gray-200">
                      {t('zaventem.hero.priceTitle')}
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1 sm:mb-2">
                    {t('zaventem.hero.price')}
                  </div>
                  <p className="text-emerald-300 font-semibold text-xs sm:text-sm lg:text-base">
                    {t('zaventem.hero.priceDetail')}
                  </p>
                </div>
              </motion.div>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 lg:gap-4 justify-center lg:justify-start px-2 sm:px-0">
                <a href="tel:+3228444434" className="w-full sm:flex-1 lg:flex-initial">
                  <Button size="lg" className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg rounded-xl shadow-lg transition-all duration-300 hover:scale-105">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 mr-1 sm:mr-2 lg:mr-3" />
                    {t('zaventem.hero.bookNow')}
                  </Button>
                </a>
                <a 
                  href="https://wa.me/3228444434?text=Bonjour,%20j'aimerais%20réserver%20une%20navette%20pour%20l'aéroport%20de%20Zaventem."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 lg:flex-initial"
                >
                  <Button size="lg" className="w-full sm:w-auto bg-white/15 hover:bg-white/25 border-2 border-white/40 text-white font-semibold px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105">
                    <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 mr-1 sm:mr-2 lg:mr-3" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Aéroport de Zaventem - Navette taxi premium"
                className="rounded-2xl shadow-2xl w-full max-w-lg mx-auto h-64 lg:h-80 xl:h-96 object-cover"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
              {t('zaventem.services.sectionTitle') || "Nos Services Navette Zaventem"}
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 px-2">
              {t('zaventem.services.sectionSubtitle') || "Transport premium vers l'aéroport de Bruxelles-National"}
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {serviceData.map((item, index) => (
              <Card key={index} className="h-full border-2 border-emerald-100 hover:shadow-xl transition-all duration-300 flex flex-col">
                <CardHeader className="text-center pb-4 flex-shrink-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <item.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-emerald-600" />
                  </div>
                  <CardTitle className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 px-2">
                    {item.title}
                  </CardTitle>
                  <p className="text-sm sm:text-base text-gray-600 px-2">
                    {item.description}
                  </p>
                </CardHeader>
                
                <CardContent className="pt-0 flex-1 flex flex-col justify-between">
                  <div className="space-y-2 mb-4 sm:mb-6 flex-1">
                    {item.features && item.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 flex-shrink-0" />
                        <span className="text-xs sm:text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 mt-auto">
                    <Badge className="bg-emerald-100 text-emerald-800 mb-4 w-full justify-center py-2 font-semibold text-xs sm:text-sm">
                      {item.price}
                    </Badge>
                    
                    <a href="tel:+3228444434" className="block">
                      <Button className="w-full bg-emerald-600 hover:bg-emerald-700 font-semibold py-2.5 sm:py-3 text-xs sm:text-sm lg:text-base">
                        <Phone className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        Réserver
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
              {pricing.sectionTitle}
            </h3>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 px-2">
              {pricing.sectionSubtitle}
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden shadow-xl">
              <CardHeader className="bg-emerald-600 text-white text-center p-3 sm:p-4 lg:p-6">
                <CardTitle className="text-lg sm:text-xl lg:text-2xl">{pricing.tableHeader}</CardTitle>
                <p className="text-emerald-100 text-sm sm:text-base">{pricing.tableSubheader}</p>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm sm:text-base">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-3 py-3 sm:px-6 sm:py-4 text-left font-semibold text-gray-900">{pricing.colZone}</th>
                        <th className="px-3 py-3 sm:px-6 sm:py-4 text-center font-semibold text-gray-900">{pricing.colPrice}</th>
                        <th className="px-3 py-3 sm:px-6 sm:py-4 text-center font-semibold text-gray-900">{pricing.colDuration}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pricing.zones && pricing.zones.map((zone, index) => (
                        <tr key={index} className="border-t border-gray-200 hover:bg-emerald-50">
                          <td className="px-3 py-3 sm:px-6 sm:py-4 font-medium text-gray-900">{zone.zone}</td>
                          <td className="px-3 py-3 sm:px-6 sm:py-4 text-center">
                            <Badge className="bg-emerald-600 text-white font-bold">{zone.price}</Badge>
                          </td>
                          <td className="px-3 py-3 sm:px-6 sm:py-4 text-center text-gray-600">{zone.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 text-center lg:text-left px-2 sm:px-0">
                {t('zaventem.whyUs.sectionTitle')}
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-6 sm:mb-8 text-center lg:text-left px-2 sm:px-0">
                {t('zaventem.whyUs.sectionSubtitle')}
              </p>

              <div className="space-y-3 sm:space-y-4 lg:space-y-6">
                <div className="flex items-start gap-3 px-2 sm:px-0">
                  <div className="bg-emerald-100 p-1.5 sm:p-2.5 lg:p-3 rounded-lg flex-shrink-0">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg">{t('zaventem.whyUs.feature1_title')}</h4>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base">{t('zaventem.whyUs.feature1_text')}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 px-2 sm:px-0">
                  <div className="bg-emerald-100 p-1.5 sm:p-2.5 lg:p-3 rounded-lg flex-shrink-0">
                    <Euro className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg">{t('zaventem.whyUs.feature2_title')}</h4>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base">{t('zaventem.whyUs.feature2_text')}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 px-2 sm:px-0">
                  <div className="bg-emerald-100 p-1.5 sm:p-2.5 lg:p-3 rounded-lg flex-shrink-0">
                    <Shield className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg">{t('zaventem.whyUs.feature3_title')}</h4>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base">{t('zaventem.whyUs.feature3_text')}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 px-2 sm:px-0">
                  <div className="bg-emerald-100 p-1.5 sm:p-2.5 lg:p-3 rounded-lg flex-shrink-0">
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg">{t('zaventem.whyUs.feature4_title')}</h4>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base">{t('zaventem.whyUs.feature4_text')}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="px-2 sm:px-0"
            >
              <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 p-3 sm:p-5 lg:p-8">
                <CardContent className="text-center space-y-4 sm:space-y-6 p-0">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Star className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white" />
                  </div>
                  <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{t('zaventem.whyUs.satisfactionTitle')}</h4>
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 text-xs sm:text-sm lg:text-base">
                    {t('zaventem.whyUs.satisfactionText')}
                  </p>
                  
                  <div className="bg-white rounded-xl p-3 sm:p-5 shadow-lg">
                    <h5 className="font-bold text-gray-900 mb-4 text-sm sm:text-base lg:text-lg">{t('zaventem.whyUs.bookingTitle')}</h5>
                    <a href="tel:+3228444434">
                      <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 mb-4 py-2.5 sm:py-3 lg:py-4 text-xs sm:text-sm lg:text-base">
                        <Phone className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 mr-2" />
                        {t('zaventem.whyUs.callText')}
                      </Button>
                    </a>
                    <p className="text-xs sm:text-sm text-gray-500">{t('zaventem.whyUs.bookingText')}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
