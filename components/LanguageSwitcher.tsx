import React from 'react';
import { StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { NeonButton } from './ui/NeonButton';
import { spacing } from '@/constants/Theme';

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  
  const currentLanguage = i18n.language;
  
  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
  };
  
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle" style={styles.title}>
        {t('language')}
      </ThemedText>
      
      <ThemedView style={styles.buttonContainer}>
        <NeonButton
          title="English"
          variant={currentLanguage === 'en' ? 'primary' : 'secondary'}
          onPress={() => changeLanguage('en')}
          style={[styles.languageButton, currentLanguage === 'en' && styles.activeButton]}
        />
        
        <NeonButton
          title="Suomi"
          variant={currentLanguage === 'fi' ? 'primary' : 'secondary'}
          onPress={() => changeLanguage('fi')}
          style={[styles.languageButton, currentLanguage === 'fi' && styles.activeButton]}
        />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    alignItems: 'center',
  },
  title: {
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  languageButton: {
    minWidth: 80,
  },
  activeButton: {
    opacity: 1,
  },
});