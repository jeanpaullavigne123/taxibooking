import React from 'react';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe } from 'lucide-react';
import { useTranslation } from '../LanguageProvider';

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useTranslation();

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  ];

  const currentLang = languages.find(lang => lang.code === language) || languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="p-2 text-gray-700 hover:bg-gray-100 flex items-center gap-2">
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline text-sm">{currentLang.flag}</span>
          <span className="sr-only">{t('langSwitcher.change') || 'Changer de langue'} - {t('langSwitcher.current') || 'Actuel'}: {currentLang.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <div className="px-2 py-1.5 text-xs text-gray-500 border-b mb-1">
          {t('langSwitcher.select') || 'Sélectionner la langue'}
        </div>
        {languages.map((lang) => (
          <DropdownMenuItem 
            key={lang.code} 
            onClick={() => setLanguage(lang.code)}
            className={`cursor-pointer ${language === lang.code ? 'bg-emerald-50' : ''}`}
          >
            <span className="mr-3 text-lg">{lang.flag}</span>
            <div className="flex-1">
              <span>{lang.name}</span>
              {language === lang.code && (
                <span className="ml-2 text-xs text-emerald-600">✓ {t('langSwitcher.current') || 'Actuel'}</span>
              )}
            </div>
          </DropdownMenuItem>
        ))}
        <div className="border-t mt-1 pt-1">
          <div className="px-2 py-1 text-xs text-gray-500">
            {t('langSwitcher.wip') || 'Traductions en cours'}
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}