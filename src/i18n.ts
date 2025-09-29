import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    lng: 'pt', // Definir o idioma padrão como português
    fallbackLng: 'pt',
    debug: false,
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    ns: [
      'common',
      'dashboard',
      'clients',
      'properties',
      'imovel_details',
      'demand_map',
      'segmentation',
      'forecasts',
      'analytics',
      'reports',
      'api_page',
      'settings',
      'company_management',
      'user_management',
      'auth',
      'not_found',
      'property_form'
    ],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: true,
    },
  });

export default i18n;