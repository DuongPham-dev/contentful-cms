import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enUS from '@/public/locales/en-US/common.json';
import viVN from '@/public/locales/vi-VN/common.json';

const resources = {
  'en-US': { translation: enUS },
  'vi-VN': { translation: viVN },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en-US',
  fallbackLng: 'en-US',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
