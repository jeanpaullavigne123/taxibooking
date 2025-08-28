

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Car, 
  Phone, 
  Star,
  CheckCircle,
  MessageCircle,
  Menu,
  X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPageUrl } from '@/utils';
import LanguageSwitcher from './components/layout/LanguageSwitcher';
import { LanguageProvider, useTranslation } from './components/LanguageProvider';

const AppContent = ({ children }) => {
  const { t, isInitialized } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/' || location.pathname === createPageUrl('Home');

  // Add preconnect hints for critical origins
  useEffect(() => {
    const preconnectUrls = [
      "https://app.base44.com",
      "https://base44.app"
    ];
    
    preconnectUrls.forEach(url => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = url;
      link.crossOrigin = "anonymous";
      document.head.appendChild(link);
    });
  }, []); // Empty dependency array ensures this runs only once on mount

  // Close mobile menu when location changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Show loading state while initializing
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

  const navLinks = [
    { href: isHomePage ? '#taxi-bruxelles' : `${createPageUrl('Home')}#taxi-bruxelles`, text: t('nav.services') || 'Services' },
    { href: createPageUrl('zaventem'), text: t('nav.zaventem') || 'Zaventem' },
    { href: createPageUrl('charleroi'), text: t('nav.charleroi') || 'Charleroi' },
    { href: isHomePage ? '#about' : `${createPageUrl('Home')}#about`, text: t('nav.about') || 'À propos' },
    { href: isHomePage ? '#contact' : `${createPageUrl('Home')}#contact` , text: t('nav.contact') || 'Contact' }
  ];

  const NavLink = ({ href, children, className, onClick }) => {
    const isPageLink = href.startsWith('/');
    if (isPageLink) {
      return (
        <Link to={href} className={className} onClick={onClick}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  };

  return (
    <>
      {/* Critical CSS inlined pour éviter le blocage */}
      <style>{`
        .taxi-logo { font-family: system-ui, -apple-system, sans-serif; }
        .loading-spinner { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

      <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                <Link to={createPageUrl('Home')} className="flex items-center" aria-label="Accueil Taxi Bruxelles Reservation">
                    <div className="taxi-logo inline-block font-extrabold tracking-tighter text-gray-800 leading-none">
                        <div className="text-base sm:text-xl md:text-2xl text-left">TaxiBruxelles</div>
                        <div className="text-base sm:text-xl md:text-2xl text-left -mt-3 sm:-mt-4 flex items-baseline">
                            <div className="flex-grow flex justify-between">
                                {'Reservation'.split('').map((char, index) => <span key={index}>{char}</span>)}
                            </div>
                            <span className="text-emerald-600 text-3xl sm:text-4xl ml-1">.</span>
                        </div>
                    </div>
                </Link>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center space-x-3 lg:space-x-4 2xl:space-x-6">
              {navLinks.map(link => (
                  <NavLink key={link.href} href={link.href} className="text-gray-700 hover:text-emerald-600 transition-colors font-medium text-sm lg:text-base 2xl:text-lg">
                      {link.text}
                  </NavLink>
              ))}
              <div className="flex items-center gap-2 ml-3 pl-3 border-l border-gray-200">
                <LanguageSwitcher />
                <a href="tel:+3228444434" aria-label="Appeler Taxi Bruxelles Reservation au +32 2 844 44 34">
                  <Button className="bg-emerald-600 hover:bg-emerald-700 font-semibold px-3 lg:px-4 text-xs lg:text-sm">
                    <Phone className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2" />
                    <span className="hidden 2xl:inline">+32 2 844 44 34</span>
                    <span className="2xl:hidden">{t('nav.call') || 'Appeler'}</span>
                  </Button>
                </a>
              </div>
            </div>

            {/* Mobile/Tablet Menu Button */}
            <div className="xl:hidden flex items-center gap-2">
                <LanguageSwitcher />
                <Button
                  variant="ghost"
                  className="p-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-white border-t border-gray-100"
            >
              <div className="px-3 sm:px-4 py-3 sm:py-4 space-y-2 sm:space-y-3 max-w-7xl mx-auto">
                {navLinks.map(link => (
                    <NavLink 
                      key={link.href} 
                      href={link.href}
                      className="block py-2 text-gray-700 hover:text-emerald-600 font-medium text-base"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.text}
                    </NavLink>
                ))}
                <div className="pt-2 sm:pt-3 border-t border-gray-100 space-y-2">
                  <a href="tel:+3228444434" className="block">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 font-semibold justify-start py-3">
                      <Phone className="w-4 h-4 mr-3" />
                      {t('footer.contactTitle') || 'Contact'} - +32 2 844 44 34
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="min-h-screen">{children}</main>

      <footer className="bg-emerald-900 text-white py-6 sm:py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="mb-3 sm:mb-4">
                  <Link to={createPageUrl('Home')} aria-label="Accueil Taxi Bruxelles Reservation">
                      <div className="taxi-logo inline-block font-extrabold tracking-tighter text-white leading-none">
                          <div className="text-lg sm:text-xl md:text-2xl text-left">TaxiBruxelles</div>
                          <div className="text-lg sm:text-xl md:text-2xl text-left -mt-3 sm:-mt-4 flex items-baseline">
                              <div className="flex-grow flex justify-between">
                                  {'Reservation'.split('').map((char, index) => <span key={index}>{char}</span>)}
                              </div>
                              <span className="text-emerald-400 text-3xl sm:text-4xl ml-1">.</span>
                          </div>
                      </div>
                  </Link>
              </div>
              <p className="text-emerald-200 text-sm mb-3 sm:mb-4">
                {t('footer.description') || 'Service de taxi premium à Bruxelles et dans toute la Belgique.'}
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg">{t('footer.servicesTitle') || 'Services'}</h4>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-emerald-200">
                <li><NavLink href={isHomePage ? '#taxi-bruxelles' : `${createPageUrl('Home')}#taxi-bruxelles`} className="hover:text-white">{t('nav.services') || 'Services'}</NavLink></li>
                <li><NavLink href={createPageUrl('zaventem')} className="hover:text-white">{t('nav.zaventem') || 'Zaventem'}</NavLink></li>
                <li><NavLink href={createPageUrl('charleroi')} className="hover:text-white">{t('nav.charleroi') || 'Charleroi'}</NavLink></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg">{t('footer.belgiumZonesTitle') || 'Zones de service'}</h4>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-emerald-200">
                <li>Bruxelles & périphérie</li>
                <li>Anvers, Gand, Liège</li>
                <li>Namur, Louvain, Bruges</li>
                <li>Toute la Belgique</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg">{t('footer.contactTitle') || 'Contact'}</h4>
              <div className="space-y-2 sm:space-y-3 text-sm">
                <div className="bg-emerald-800/50 rounded-lg p-2 sm:p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-300" />
                    <span className="text-emerald-200 text-xs font-semibold uppercase tracking-wide">24h/24</span>
                  </div>
                  <a href="tel:+3228444434" className="text-white font-bold text-sm sm:text-base lg:text-lg hover:text-emerald-300 transition-colors break-all sm:break-normal">
                    +32 2 844 44 34
                  </a>
                </div>
                <p className="text-emerald-200 text-xs sm:text-sm">✉️ info@taxibr.be</p>
                <p className="text-emerald-200 text-xs sm:text-sm">📍 Service dans toute la Belgique</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-emerald-800 mt-6 sm:mt-8 pt-6 sm:pt-8">
            <div className="text-center text-xs sm:text-sm text-emerald-200 mb-3 sm:mb-4">
              <p>{t('footer.copyright') || '© 2024 Taxi Bruxelles Reservation. Tous droits réservés.'}</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default function Layout({ children }) {
  return (
    <LanguageProvider>
      <AppContent>{children}</AppContent>
    </LanguageProvider>
  );
}

