import React from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  StatusBar,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';

const DESTINATIONS = [
  { id: '1', name: 'Pokhara', country: 'Nepal', emoji: '🏔️', tag: 'mountains', price: '$320' },
  { id: '2', name: 'Goa', country: 'India', emoji: '🏖️', tag: 'beaches', price: '$180' },
  { id: '3', name: 'Kathmandu', country: 'Nepal', emoji: '🏯', tag: 'cities', price: '$210' },
  { id: '4', name: 'Manali', country: 'India', emoji: '❄️', tag: 'mountains', price: '$270' },
];

const COLORS = ['#4F8EF7', '#F7714F', '#4FC2A0', '#A04FF7'];

export default function HomeScreen({ onNavigate }) {
  const { t } = useTranslation();
  const [search, setSearch] = React.useState('');

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* Hero Header */}
      <View style={styles.hero}>
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <LanguageSwitcher />
          <Text style={styles.heroTitle}>{t('home.title')}</Text>
          <Text style={styles.heroSubtitle}>{t('home.subtitle')}</Text>

          {/* Search Bar */}
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder={t('home.search')}
              placeholderTextColor="rgba(100,116,139,0.8)"
              value={search}
              onChangeText={setSearch}
            />
          </View>
        </View>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Popular Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('home.popular')}</Text>
          <TouchableOpacity onPress={() => onNavigate('explore')}>
            <Text style={styles.seeAll}>{t('home.seeAll')}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardRow}>
          {DESTINATIONS.map((dest, idx) => (
            <TouchableOpacity
              key={dest.id}
              style={[styles.card, { borderTopColor: COLORS[idx % COLORS.length] }]}
              activeOpacity={0.85}
              onPress={() => onNavigate('booking', dest)}>
              <Text style={styles.cardEmoji}>{dest.emoji}</Text>
              <Text style={styles.cardName}>{dest.name}</Text>
              <Text style={styles.cardCountry}>{dest.country}</Text>
              <View style={styles.cardFooter}>
                <Text style={[styles.cardTag, { color: COLORS[idx % COLORS.length] }]}>
                  {dest.tag}
                </Text>
                <Text style={styles.cardPrice}>{dest.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Banner */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('home.featured')}</Text>
        </View>
        <View style={styles.featuredCard}>
          <Text style={styles.featuredEmoji}>✈️</Text>
          <View style={styles.featuredText}>
            <Text style={styles.featuredTitle}>Everest Base Camp</Text>
            <Text style={styles.featuredSub}>14-day trek · Nepal</Text>
          </View>
          <Text style={styles.featuredPrice}>$890</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0F172A' },
  hero: {
    backgroundColor: '#1E293B',
    paddingTop: 50,
    paddingBottom: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(79,142,247,0.07)',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroContent: { paddingHorizontal: 20, gap: 10 },
  heroTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#F1F5F9',
    letterSpacing: -0.5,
    marginTop: 8,
  },
  heroSubtitle: { fontSize: 15, color: '#94A3B8', marginBottom: 4 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '#1E293B' },
  body: { flex: 1, paddingTop: 24 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#F1F5F9' },
  seeAll: { fontSize: 13, color: '#4F8EF7', fontWeight: '600' },
  cardRow: { paddingLeft: 20, marginBottom: 28 },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 16,
    marginRight: 14,
    width: 155,
    borderTopWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  cardEmoji: { fontSize: 36, marginBottom: 10 },
  cardName: { fontSize: 16, fontWeight: '700', color: '#F1F5F9' },
  cardCountry: { fontSize: 12, color: '#64748B', marginBottom: 10 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTag: { fontSize: 11, fontWeight: '600', textTransform: 'capitalize' },
  cardPrice: { fontSize: 14, fontWeight: '700', color: '#F1F5F9' },
  featuredCard: {
    marginHorizontal: 20,
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#4F8EF7',
    shadowColor: '#4F8EF7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 16,
  },
  featuredEmoji: { fontSize: 36, marginRight: 14 },
  featuredText: { flex: 1 },
  featuredTitle: { fontSize: 16, fontWeight: '700', color: '#F1F5F9' },
  featuredSub: { fontSize: 12, color: '#64748B', marginTop: 2 },
  featuredPrice: { fontSize: 18, fontWeight: '800', color: '#4F8EF7' },
});
