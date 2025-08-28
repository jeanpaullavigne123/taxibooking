
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from '../LanguageProvider';

export default function ContactSection() {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: Phone,
      title: "Téléphone",
      info: "+32 2 844 44 34", // Updated phone number
      subtitle: "Disponible 24h/24",
      bgColor: "bg-emerald-600",
      borderColor: "border-emerald-500",
      textColor: "text-white",
      link: "tel:+3228444434" // Updated phone number link
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Business",
      info: "Message direct",
      subtitle: "Réponse rapide garantie",
      bgColor: "bg-green-600",
      borderColor: "border-green-500",
      textColor: "text-white",
      link: "https://wa.me/3228444434?text=Bonjour,%20j'aimerais%20obtenir%20des%20informations%20sur%20vos%20services%20de%20taxi." // Updated WhatsApp link
    },
    {
      icon: Mail,
      title: "Email professionnel",
      info: "info@taxibr.be",
      subtitle: "Réponse sous 2h",
      bgColor: "bg-blue-600",
      borderColor: "border-blue-500",
      textColor: "text-white",
      link: "mailto:info@taxibr.be"
    },
    {
      icon: MapPin,
      title: "Localisation",
      info: "Bruxelles & environs",
      subtitle: "Zone de service",
      bgColor: "bg-purple-600",
      borderColor: "border-purple-500",
      textColor: "text-white"
    }
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 bg-gradient-to-r from-emerald-900 to-emerald-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">Contactez-nous</h3>
          <p className="text-lg sm:text-xl text-emerald-100 max-w-2xl mx-auto">
            Notre équipe professionnelle est à votre disposition pour répondre à toutes vos questions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 ${item.borderColor} hover:bg-white/15 transition-all duration-300 group ${item.link ? 'cursor-pointer' : ''}`}
                  onClick={() => item.link && window.open(item.link, item.link.startsWith('http') ? '_blank' : '_self')}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className={`${item.bgColor} p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-bold text-white mb-2 text-lg">{item.title}</h4>
                    <p className={`font-semibold mb-1 ${
                      item.title === 'Téléphone'
                        ? 'text-2xl text-emerald-300'
                        : 'text-white'
                    }`}>
                      {item.info}
                    </p>
                    <p className="text-emerald-300 text-sm">{item.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Action Cards */}
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-emerald-400/30">
              <h4 className="font-bold text-white mb-6 text-xl text-center">
                Réservation express
              </h4>
              <div className="flex flex-col gap-4">
                <a href="tel:+3228444434" className="group">
                  <div className="bg-emerald-600 hover:bg-emerald-700 rounded-xl p-4 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-lg">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-bold text-white text-lg">Appel direct</h5>
                        <p className="text-emerald-100 text-sm">+32 2 844 44 34 - Réponse immédiate</p>
                      </div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/3228444434?text=Bonjour%20TaxiBruxellesReservation,%0A%0AJe%20souhaite%20réserver%20un%20taxi.%0A%0AMes%20informations%20:%0A-%20Nom%20:%20%0A-%20Point%20de%20départ%20:%20%0A-%20Destination%20:%20%0A-%20Date%20et%20heure%20:%20%0A-%20Nombre%20de%20passagers%20:%20%0A%0AMerci%20!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <div className="bg-green-600 hover:bg-green-700 rounded-xl p-4 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-lg">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-bold text-white text-lg">WhatsApp Business</h5>
                        <p className="text-green-100 text-sm">Message avec formulaire pré-rempli</p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-emerald-700">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-emerald-300" />
                <h4 className="font-semibold text-white text-lg">Horaires de service</h4>
              </div>
              <div className="space-y-2 text-emerald-200">
                <div className="flex justify-between">
                  <span>Lundi - Dimanche</span>
                  <span className="font-semibold text-white">24h/24</span>
                </div>
                <div className="flex justify-between">
                  <span>Jours fériés</span>
                  <span className="font-semibold text-white">Service maintenu</span>
                </div>
                <p className="text-sm text-emerald-300 mt-3">
                  Notre service de taxi est disponible en permanence pour tous vos déplacements.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact CTA (replaces form) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white border-0 shadow-2xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Phone className="w-6 h-6 text-emerald-600" />
                  Besoin d'un taxi urgent ?
                </CardTitle>
                <p className="text-gray-600">
                  Contactez-nous directement par téléphone pour une réponse immédiate.
                </p>
              </CardHeader>

              <CardContent>
                {/* Added quality photo */}
                <img
                  src="https://images.unsplash.com/photo-1517404215738-15263e9f9178?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Taxi en service dans la ville"
                  className="rounded-xl mb-6 w-full h-48 object-cover object-center shadow-lg"
                  loading="lazy"
                  decoding="async"
                />

                {/* CTA Button */}
                <a href="tel:+3228444434" className="block"> {/* Updated phone number link */}
                  <Button
                    type="button"
                    size="lg"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 mb-4 text-sm sm:text-base"
                  >
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Appeler pour plus d'infos
                  </Button>
                </a>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Préférez-vous nous appeler ? Nos conseillers sont disponibles 24h/24 pour répondre à toutes vos questions.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
