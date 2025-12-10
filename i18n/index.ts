import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

// Translation files
const resources = {
  en: {
    translation: {
      // Navigation
      home: 'Home',
      challenges: 'Challenges',
      categories: 'Categories',
      settings: "Settings",
      
      // Home screen
      homeTitle: 'Home',
      level: 'You are on level {{level}}',
      progress: 'Progress: {{progress}}% (Avg Score: {{avgScore}})',
      loading: 'Loading...',
      calculatingProgress: 'Calculating progress...',
      startDrill: 'Start Drill',
      
      // Badges
      badges: 'Badges Earned',
      
      // Challenge categories
      challengeCategories: 'Challenge Categories',
      challengesAvailable: '{{count}} challenges available',
      explore: 'Explore {{category}}',
      
      // Practice screen
      instructions: 'Instructions:',
      enterScore: 'Enter Your Score',
      scoreHint: 'Enter a number between 0-100 based on successful attempts',
      scorePlaceholder: 'Score (0-100)',
      saveScore: 'Save Score',
      saving: 'Saving...',
      bestScore: 'Best Score: {{score}}/100',
      practiceAgain: 'Practice Again',
      startChallenge: 'Start Challenge',
      
      // Alerts and messages
      invalidScore: 'Invalid Score',
      scoreRangeError: 'Please enter a score between 0 and 100',
      scoreSaved: 'Score Saved!',
      scoreRecorded: 'Your {{name}} score of {{score}}/100 has been recorded.',
      error: 'Error',
      saveScoreError: 'Failed to save score. Please try again.',
      missingChallengeInfo: 'Missing challenge or category information',
      challengeNotFound: 'Challenge not found',
      categoryNotFound: 'Category not found',
      language: 'Language',
      
      // Button text
      ok: 'OK'
    }
  },
  fi: {
    translation: {
      // Navigation
      home: 'Koti',
      challenges: 'Haasteet',
      categories: 'Kategoriat',
      settings: "Asetukset",
      
      // Home screen
      homeTitle: 'Koti',
      level: 'Olet tasolla {{level}}',
      progress: 'Edistyminen: {{progress}}% (Keskiarvo: {{avgScore}})',
      loading: 'Ladataan...',
      calculatingProgress: 'Lasketaan edistymistä...',
      startDrill: 'Aloita Harjoitus',
      
      // Badges
      badges: 'Ansaitut Merkit',
      
      // Challenge categories
      challengeCategories: 'Haastekategoriat',
      challengesAvailable: '{{count}} haastetta saatavilla',
      explore: 'Tutki {{category}}',
      
      // Practice screen
      instructions: 'Ohjeet:',
      enterScore: 'Syötä Pisteesi',
      scoreHint: 'Syötä luku 0-100 onnistuneiden yritysten perusteella',
      scorePlaceholder: 'Pisteet (0-100)',
      saveScore: 'Tallenna Pisteet',
      saving: 'Tallennetaan...',
      bestScore: 'Paras tulos: {{score}}/100',
      practiceAgain: 'Harjoittele Uudelleen',
      startChallenge: 'Aloita Haaste',
      
      // Alerts and messages
      invalidScore: 'Virheelliset Pisteet',
      scoreRangeError: 'Ole hyvä ja syötä pisteet väliltä 0-100',
      scoreSaved: 'Pisteet Tallennettu!',
      scoreRecorded: '{{name}}-tuloksesi {{score}}/100 on tallennettu.',
      error: 'Virhe',
      saveScoreError: 'Pisteiden tallentaminen epäonnistui. Yritä uudelleen.',
      missingChallengeInfo: 'Haaste- tai kategoriatiedot puuttuvat',
      challengeNotFound: 'Haastetta ei löytynyt',
      categoryNotFound: 'Kategoriaa ei löytynyt',
      language: 'Kieli',
      
      // Button text
      ok: 'OK'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: Localization.getLocales()[0]?.languageCode || 'en', // Use device language or fallback to English
    fallbackLng: 'en',
    debug: __DEV__,
    
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;