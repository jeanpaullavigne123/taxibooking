import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import { translations as allTranslations } from './translations';
import get from 'lodash/get';

export const LanguageContext = createContext({
  language: 'fr',
  setLanguage: () => {},
  t: (key) => key,
  isInitialized: false
});

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('fr');
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize language from localStorage on mount
  useEffect(() => {
    try {
      const savedLanguage = localStorage?.getItem?.('selectedLanguage');
      if (savedLanguage && ['fr', 'en', 'nl'].includes(savedLanguage)) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.warn('Error loading language from localStorage:', error);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  const changeLanguage = useCallback((lang) => {
    if (!['fr', 'en', 'nl'].includes(lang)) return;
    
    setLanguage(lang);
    try {
      localStorage?.setItem?.('selectedLanguage', lang);
    } catch (error) {
      console.warn('Error saving language to localStorage:', error);
    }
  }, []);

  const t = useCallback((key, options = {}) => {
    const { returnObjects = false } = options;
    
    try {
      // Use modern syntax for object access
      let translation = get(allTranslations[language], key);
      if (translation === undefined) {
        translation = get(allTranslations.fr, key);
      }

      if (translation === undefined) {
        if (returnObjects) {
          return [];
        }
        return key;
      }

      return translation;
    } catch (error) {
      console.error('Error in translation function:', error);
      return returnObjects ? [] : key;
    }
  }, [language]);

  // Use modern object property shorthand
  const contextValue = {
    language,
    setLanguage: changeLanguage,
    t,
    isInitialized
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    console.error('useTranslation must be used within a LanguageProvider');
    return {
      language: 'fr',
      setLanguage: () => {},
      t: (key) => key,
      isInitialized: true
    };
  }
  return context;
};