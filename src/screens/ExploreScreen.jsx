import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useTranslation } from 'react-i18next';

const ALL_DESTINATIONS = [
  { id: '1', name: 'Pokhara', country: 'Nepal', emoji: '🏔️', tag: 'mountains', price: '$320', rating: '4.9' },
  { id: '2', name: 'Goa', country: 'India', emoji: '🏖️', tag: 'beaches', price: '$180', rating: '4.7' },
  { id: '3', name: 'Kathmandu', country: 'Nepal', emoji: '🏯', tag: 'cities', price: '$210', rating: '4.6' },
  { id: '4', name: 'Manali', country: 'India', emoji: '❄️', tag: 'mountains', price: '$270', rating: '4.8' },
  { id: '5', name: 'Mumbai', country: 'India', emoji: '🌆', tag: 'cities', price: '$150', rating: '4.5' },
  { id: '6', name: 'Chitwan', country: 'Nepal', emoji: '🦏', tag: 'mountains', price: '$195', rating: '4.7' },
  { id: '7', name: 'Kerala', country: 'India', emoji: '🌴', tag: 'beaches', price: '$230', rating: '4.9' },
  { id: '8', name: 'Bhaktapur', country: 'Nepal', emoji: '🕌', tag: 'cities', price: '$175', rating: '4.8' },
];

const FILTERS = ['all', 'mountains', 'beaches', 'cities'];
const ACCENT = { mountains: '#4F8EF7', beaches: '#4FC2A0', cities: '#F7714F', all: '#A04FF7' };

export default function ExploreScreen({ onNavigate }) {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? ALL_DESTINATIONS
      : ALL_DESTINATIONS.filter(d => d.tag === activeFilter);

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('explore.title')}</Text>
        <Text style={styles.filterLabel}>{t('explore.filter')}</Text>
      </View>

      {/* Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={styles.filterContent}>
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[
              styles.pill,
              activeFilter === f && { backgroundColor: ACCENT[f] || '#4F8EF7' },
            ]}
            onPress={() => setActiveFilter(f)}
            activeOpacity={0.8}>
            <Text style={[styles.pillText, activeFilter === f && styles.pillTextActive]}>
              {t(`explore.${f}`)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Destination Grid */}
      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{t('explore.noResults')}</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => onNavigate('booking', item)}>
              <View style={[styles.emojiBox, { backgroundColor: ACCENT[item.tag] + '22' }]}>
                <Text style={styles.emoji}>{item.emoji}</Text>
              </View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.country}>{item.country}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.price}>{item.price}</Text>
                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>⭐ {item.rating}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0F172A' },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#1E293B',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#F1F5F9' },
  filterLabel: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  filterRow: { marginTop: 16 },
  filterContent: { paddingHorizontal: 20, gap: 8 },
  pill: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  pillText: { color: '#64748B', fontWeight: '600', fontSize: 13, textTransform: 'capitalize' },
  pillTextActive: { color: '#fff' },
  listContent: { padding: 16, paddingBottom: 100 },
  row: { justifyContent: 'space-between', marginBottom: 14 },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 16,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  emojiBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  emoji: { fontSize: 28 },
  name: { fontSize: 16, fontWeight: '700', color: '#F1F5F9' },
  country: { fontSize: 12, color: '#64748B', marginTop: 2, marginBottom: 10 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 15, fontWeight: '800', color: '#4F8EF7' },
  ratingBadge: {
    backgroundColor: 'rgba(79,142,247,0.12)',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  ratingText: { fontSize: 11, color: '#94A3B8', fontWeight: '600' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#64748B', fontSize: 16 },
});
