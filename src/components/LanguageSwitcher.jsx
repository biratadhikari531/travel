import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { useTranslation } from 'react-i18next';

const LANGUAGES = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'ne', label: 'नेपाली', full: 'Nepali' },
  { code: 'hi', label: 'हिंदी', full: 'Hindi' },
];

export default function LanguageSwitcher({ compact = false }) {
  const { i18n } = useTranslation();

  const handleChange = code => {
    i18n.changeLanguage(code);
  };

  return (
    <View style={[styles.container, compact && styles.containerCompact]}>
      {LANGUAGES.map(lang => {
        const isActive = i18n.language === lang.code;
        return (
          <TouchableOpacity
            key={lang.code}
            accessibilityLabel={`Switch to ${lang.full}`}
            accessibilityRole="button"
            onPress={() => handleChange(lang.code)}
            style={[
              styles.btn,
              isActive && styles.btnActive,
              compact && styles.btnCompact,
            ]}
            activeOpacity={0.75}>
            <Text
              style={[
                styles.label,
                isActive && styles.labelActive,
                compact && styles.labelCompact,
              ]}>
              {lang.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 30,
    alignSelf: 'center',
  },
  containerCompact: {
    padding: 6,
    gap: 4,
  },
  btn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  btnActive: {
    backgroundColor: '#4F8EF7',
    borderColor: '#4F8EF7',
    shadowColor: '#4F8EF7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  btnCompact: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  label: {
    color: 'rgba(255,255,255,0.65)',
    fontWeight: '600',
    fontSize: 13,
    letterSpacing: 0.3,
  },
  labelActive: {
    color: '#fff',
  },
  labelCompact: {
    fontSize: 11,
  },
});
