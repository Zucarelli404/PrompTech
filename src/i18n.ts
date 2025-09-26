import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'pt', // Idioma padrão caso o idioma detectado não esteja disponível
    debug: false, // Mude para true para ver logs de debug no console
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'sessionStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage', 'cookie'],
    },
    backend: {
      loadPath: '/locales/{{lng}}/translation.json', // Caminho para carregar os arquivos de tradução
    },
    interpolation: {
      escapeValue: false, // React já protege contra XSS
    },
    react: {
      useSuspense: true, // Habilita o uso de Suspense para carregamento de traduções
    },
  });

export default i18n;