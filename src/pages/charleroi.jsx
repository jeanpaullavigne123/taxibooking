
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
  Car,
  Route
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from '../components/LanguageProvider';

export default function CharleroiPage() {
  const { t, isInitialized } = useTranslation();

  // SEO Meta tags
  useEffect(() => {
    if (isInitialized) {
      document.title = "Navette Aéroport Charleroi | Taxi Bruxelles ⇄ CRL | Tarif Fixe 90€";

      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', 'Navette Aéroport Charleroi (CRL) ✈️ Tarif fixe 90€ depuis/vers Bruxelles. Service 24h/24.');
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

  const serviceData = [
    {
      key: 'departure',
      icon: Plane,
      title: "Départ vers Charleroi",
      description: "Prise en charge à domicile vers l'aéroport",
      features: [
        "Prise en charge à votre adresse",
        "Calcul du trafic en temps réel",
        "Arrivée garantie à temps",
        "Aide avec les bagages"
      ],
      price: "90€ tarif fixe"
    },
    {
      key: 'arrival',
      icon: Navigation,
      title: "Accueil à Charleroi", // Changed title to be more accurate
      description: "Accueil à l'aéroport et transport",
      features: [
        "Suivi de votre vol",
        "Attente gratuite 45min",
        "Panneau avec votre nom",
        "Véhicule climatisé"
      ],
      price: "90€ tarif fixe"
    },
    {
      key: 'group',
      icon: Users,
      title: "Transport de groupe",
      description: "Van spacieux pour groupes et familles",
      features: [
        "Van 8 places disponible",
        "Grand espace bagages",
        "Sièges enfants sur demande",
        "Confort premium"
      ],
      price: "À partir de 120€"
    }
  ];

  const airlines = [
    {
      name: "Ryanair",
      description: "Principal transporteur à Charleroi"
    },
    {
      name: "Wizz Air",
      description: "Vols vers l'Europe de l'Est"
    },
    {
      name: "TUI fly",
      description: "Vols charters et réguliers"
    },
    {
      name: "Brussels Airlines",
      description: "Compagnie nationale belge"
    }
  ];

  const airlineLogos = {
    "Ryanair": "https://logo.clearbit.com/ryanair.com",
    "Wizz Air": "https://logo.clearbit.com/wizzair.com",
    "TUI fly": "https://logo.clearbit.com/tuifly.be",
    "Brussels Airlines": "https://logo.clearbit.com/brusselsairlines.com"
  };

  const zones = [
    { zone: "Bruxelles Centre", price: "90€", time: "45 min" },
    { zone: "Ixelles, Uccle, Etterbeek", price: "90€", time: "55-70 min" },
    { zone: "Schaerbeek, Molenbeek", price: "90€", time: "65-80 min" },
    { zone: "Anderlecht, Forest", price: "90€", time: "70-85 min" },
    { zone: "Charleroi Centre", price: "25€", time: "15-20 min" },
    { zone: "Mons, La Louvière", price: "45€", time: "30-40 min" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Schema.org structured data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Navette Aéroport Charleroi",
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
          "description": "Service de navette premium vers l'aéroport de Charleroi (CRL). Tarif fixe 90€, service 24h/24.",
          "serviceType": "Airport Shuttle Service",
          "areaServed": ["Bruxelles", "Charleroi", "CRL Airport"],
          "offers": {
            "@type": "Offer",
            "price": "90",
            "priceCurrency": "EUR",
            "description": "Tarif fixe Bruxelles ⇄ Aéroport Charleroi"
          }
        })}
      </script>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 text-white overflow-hidden py-8 sm:py-12 lg:py-20">
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 mb-4 sm:mb-6">
                <Plane className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-emerald-300" />
                <Badge className="bg-emerald-600 text-white px-2 py-1 sm:px-3 sm:py-1.5 lg:px-4 lg:py-2 text-xs sm:text-sm lg:text-base font-semibold">
                  CRL
                </Badge>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-3 sm:mb-4 lg:mb-6 px-2 sm:px-0">
                <span className="text-white">Navette</span>
                <br />
                <span className="text-emerald-300">Aéroport Charleroi</span>
              </h1>

              <h2 className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-100 mb-4 sm:mb-6 lg:mb-8 leading-relaxed px-2 sm:px-0">
                Service premium 24h/24 vers l'aéroport Brussels South Charleroi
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
                      Tarif garanti
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1 sm:mb-2">
                    90€
                  </div>
                  <p className="text-emerald-300 font-semibold text-xs sm:text-sm lg:text-base">
                    Bruxelles ⇄ Charleroi
                  </p>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:gap-4 mb-4 sm:mb-6 lg:mb-8 text-xs sm:text-sm px-2 sm:px-0">
                <div className="bg-white/10 rounded-lg p-2 sm:p-3 text-center">
                  <Route className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-emerald-300 mx-auto mb-1" />
                  <div className="font-semibold text-xs sm:text-sm">45 min</div>
                  <div className="text-emerald-200 text-xs">Temps de trajet</div>
                </div>
                <div className="bg-white/10 rounded-lg p-2 sm:p-3 text-center">
                  <Shield className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-emerald-300 mx-auto mb-1" />
                  <div className="font-semibold text-xs sm:text-sm">Spécialiste</div>
                  <div className="text-emerald-200 text-xs">Depuis 35 ans</div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4 justify-center lg:justify-start px-2 sm:px-0">
                <a href="tel:+3228444434" className="w-full">
                  <Button size="lg" className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg rounded-lg sm:rounded-xl shadow-lg transition-all duration-300 hover:scale-105">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 mr-1 sm:mr-2 lg:mr-3" />
                    Réserver maintenant
                  </Button>
                </a>
                <a
                  href={`https://wa.me/3228444434?text=Bonjour, j'aimerais réserver une navette pour l'aéroport de Charleroi.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button size="lg" className="w-full bg-white/15 hover:bg-white/25 border-2 border-white/40 text-white font-semibold px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg rounded-lg sm:rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105">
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
                alt="Aéroport de Charleroi - Navette taxi premium"
                className="rounded-2xl shadow-2xl w-full max-w-lg mx-auto"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Airlines Info */}
      <section className="py-6 sm:py-8 lg:py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-6 sm:mb-8 lg:mb-12"
          >
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 sm:mb-4 px-4">
              Compagnies aériennes à Charleroi
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 px-4">
              Principales compagnies desservant l'aéroport
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {airlines.map((airline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 text-center border border-emerald-100"
              >
                <div className="h-8 sm:h-10 lg:h-12 flex items-center justify-center mb-2 sm:mb-3 lg:mb-4">
                  <img
                    src={airlineLogos[airline.name]}
                    alt={`Logo ${airline.name}`}
                    className="max-h-6 sm:max-h-7 lg:max-h-8 w-auto object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm lg:text-base">{airline.name}</h4>
                <p className="text-xs sm:text-sm text-gray-600">{airline.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4 px-4">
              Nos services navette Charleroi
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 px-4">
              Transport professionnel vers l'aéroport de Charleroi
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {serviceData.map((item, index) => (
              <Card key={index} className="h-full border-2 border-emerald-100 hover:shadow-xl transition-all duration-300">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl font-bold text-gray-900">
                    {item.title}
                  </CardTitle>
                  <p className="text-sm sm:text-base text-gray-600">
                    {item.description}
                  </p>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="space-y-2 mb-6">
                    {item.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <Badge className="bg-emerald-100 text-emerald-800 mb-4 w-full justify-center py-2">
                      {item.price}
                    </Badge>

                    <a href="tel:+3228444434" className="block">
                      <Button className="w-full bg-emerald-600 hover:bg-emerald-700 font-semibold py-3">
                        <Phone className="w-4 h-4 mr-2" />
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
      <section className="py-8 sm:py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4 px-4">
              Tarifs navette Charleroi
            </h3>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 px-4">
              Prix transparents sans suppléments cachés
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto px-2 sm:px-0">
            <Card className="overflow-hidden shadow-xl">
              <CardHeader className="bg-emerald-600 text-white text-center p-3 sm:p-4 lg:p-6">
                <CardTitle className="text-base sm:text-lg lg:text-2xl">Tarifs depuis votre zone</CardTitle>
                <p className="text-emerald-100 text-xs sm:text-sm lg:text-base">Vers l'aéroport de Charleroi</p>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm lg:text-base">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-2 py-2 sm:px-3 sm:py-3 lg:px-6 lg:py-4 text-left font-semibold text-gray-900">Zone de départ</th>
                        <th className="px-2 py-2 sm:px-3 sm:py-3 lg:px-6 lg:py-4 text-center font-semibold text-gray-900">Prix</th>
                        <th className="px-2 py-2 sm:px-3 sm:py-3 lg:px-6 lg:py-4 text-center font-semibold text-gray-900">Durée</th>
                      </tr>
                    </thead>
                    <tbody>
                      {zones.map((zone, index) => (
                        <tr key={index} className="border-t border-gray-200 hover:bg-emerald-50">
                          <td className="px-2 py-2 sm:px-3 sm:py-3 lg:px-6 lg:py-4 font-medium text-gray-900">{zone.zone}</td>
                          <td className="px-2 py-2 sm:px-3 sm:py-3 lg:px-6 lg:py-4 text-center">
                            <Badge className="bg-emerald-600 text-white font-bold text-xs sm:text-sm">{zone.price}</Badge>
                          </td>
                          <td className="px-2 py-2 sm:px-3 sm:py-3 lg:px-6 lg:py-4 text-center text-gray-600">{zone.time}</td>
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
      <section className="py-8 sm:py-12 lg:py-20 bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 text-center lg:text-left px-4 lg:px-0">
                Pourquoi nous choisir ?
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-6 sm:mb-8 text-center lg:text-left px-4 lg:px-0">
                Votre partenaire de confiance pour Charleroi
              </p>

              <div className="space-y-3 sm:space-y-4 lg:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4 px-4 lg:px-0">
                  <div className="bg-emerald-100 p-2 sm:p-3 rounded-lg flex-shrink-0">
                    <Route className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg">Spécialiste Charleroi</h4>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base">35 ans d'expérience sur cette liaison</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 px-4 lg:px-0">
                  <div className="bg-emerald-100 p-2 sm:p-3 rounded-lg flex-shrink-0">
                    <Car className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg">Véhicules premium</h4>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base">Flotte récente et bien entretenue</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 px-4 lg:px-0">
                  <div className="bg-emerald-100 p-2 sm:p-3 rounded-lg flex-shrink-0">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg">Ponctualité garantie</h4>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base">Arrivée à l'heure garantie</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 px-4 lg:px-0">
                  <div className="bg-emerald-100 p-2 sm:p-3 rounded-lg flex-shrink-0">
                    <Euro className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg">Prix transparent</h4>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base">Tarif fixe sans suppléments</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="px-4 lg:px-0"
            >
              <Card className="bg-white border-emerald-200 p-3 sm:p-4 lg:p-8">
                <CardContent className="text-center space-y-3 sm:space-y-4 lg:space-y-6 p-0">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Plane className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white" />
                  </div>
                  <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Service certifié</h4>

                  <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 shadow-inner">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4 lg:mb-6 text-center">
                      <div>
                        <div className="text-lg sm:text-xl lg:text-2xl font-bold text-emerald-600">15k+</div>
                        <div className="text-xs sm:text-sm text-gray-600">Trajets</div>
                      </div>
                      <div>
                        <div className="text-lg sm:text-xl lg:text-2xl font-bold text-emerald-600">98%</div>
                        <div className="text-xs sm:text-sm text-gray-600">Ponctualité</div>
                      </div>
                    </div>

                    <h5 className="font-bold text-gray-900 mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg">Réservez maintenant</h5>
                    <a href="tel:+3228444434">
                      <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 mb-3 sm:mb-4 text-xs sm:text-sm lg:text-base py-2 sm:py-3">
                        <Phone className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 mr-1 sm:mr-2" />
                        +32 2 844 44 34
                      </Button>
                    </a>
                    <p className="text-xs sm:text-sm text-gray-500">Réponse immédiate assurée</p>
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
