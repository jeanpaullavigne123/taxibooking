
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MapPin, Clock, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from '../LanguageProvider';

export default function SEOSection() {
  const { t } = useTranslation();

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      {/* Left Column - SEO Content */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <Card className="p-6 bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200">
          <CardContent className="p-0">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-emerald-600" />
              Taxi Bruxelles - Service Premium
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>TaxiBruxellesReservation</strong> est votre partenaire de confiance pour tous vos déplacements à 
              <strong> Bruxelles</strong> et dans toute la <strong>Belgique</strong>. Notre service de 
              <strong> taxi à Bruxelles</strong> fonctionne 24h/24 et 7j/7, avec des chauffeurs professionnels 
              et des véhicules entretenus selon les plus hauts standards.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Que ce soit pour un <strong>taxi dans le centre de Bruxelles</strong>, vers les communes d'Ixelles, 
              Uccle, Etterbeek, Schaerbeek ou pour un déplacement vers la périphérie bruxelloise, 
              nous garantissons un service rapide et professionnel.
            </p>
          </CardContent>
        </Card>

        <Card className="p-6 bg-gradient-to-r from-blue-50 to-sky-50 border-blue-200">
          <CardContent className="p-0">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-6 h-6 text-blue-600" />
              Navettes Aéroport Spécialisées
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>Navette aéroport Zaventem</strong> : Service direct depuis/vers l'aéroport de 
              Bruxelles-National (BRU) avec tarif fixe de 45€. Nos chauffeurs surveillent les horaires 
              de vol pour s'adapter aux éventuels retards.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>Navette aéroport Charleroi</strong> : Liaison comfortable vers l'aéroport de 
              Charleroi Brussels South (CRL) à tarif fixe de 90€. Réservation recommandée pour 
              les vols matinaux et tardifs.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Right Column - Service Areas & Features */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-6"
      >
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-0">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Star className="w-6 h-6 text-purple-600" />
              Transport dans Toute la Belgique
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Flandre</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Anvers (Antwerpen)</li>
                  <li>• Gand (Gent)</li>
                  <li>• Bruges (Brugge)</li>
                  <li>• Louvain (Leuven)</li>
                  <li>• Hasselt</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Wallonie</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Liège</li>
                  <li>• Charleroi</li>
                  <li>• Namur</li>
                  <li>• Mons</li>
                  <li>• Tournai</li>
                </ul>
              </div>
            </div>
            <p className="text-gray-700 text-sm">
              Notre <strong>service de taxi en Belgique</strong> couvre l'ensemble du territoire 
              avec des tarifs compétitifs pour les longues distances.
            </p>
          </CardContent>
        </Card>

        <Card className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
          <CardContent className="p-0">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Pourquoi Choisir TaxiBruxellesReservation ?</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                <span><strong>Service 24h/24</strong> - Disponibilité permanente pour tous vos besoins</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                <span><strong>Tarifs transparents</strong> - Pas de suppléments cachés</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                <span><strong>Chauffeurs agréés</strong> - Professionnels expérimentés</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                <span><strong>Véhicules récents</strong> - Confort et sécurité garantis</span>
              </li>
            </ul>
            
            <div className="mt-6 p-4 bg-emerald-100 rounded-lg">
              <div className="text-center">
                <p className="text-emerald-800 font-semibold mb-2">Réservation immédiate</p>
                <a href="tel:+3228444434">
                  <Button className="bg-emerald-600 hover:bg-emerald-700 font-bold">
                    <Phone className="w-4 h-4 mr-2" />
                    +32 2 844 44 34
                  </Button>
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
