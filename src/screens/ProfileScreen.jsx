import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';

const MENU_ITEMS = [
  { key: 'myTrips', icon: '🗺️' },
  { key: 'settings', icon: '⚙️' },
  { key: 'help', icon: '💬' },
];

export default function ProfileScreen() {
  const { t } = useTranslation();

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('profile.title')}</Text>
      </View>

      {/* Avatar Card */}
      <View style={styles.avatarCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <View style={styles.avatarInfo}>
          <Text style={styles.userName}>Juli Danu</Text>
          <Text style={styles.userEmail}>juli@travel.com</Text>
          <Text style={styles.memberSince}>{t('profile.memberSince')} 2024</Text>
        </View>
        <TouchableOpacity style={styles.editBtn} activeOpacity={0.8}>
          <Text style={styles.editBtnText}>{t('profile.editProfile')}</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        {[
          { label: 'Trips', value: '12' },
          { label: 'Countries', value: '5' },
          { label: 'Reviews', value: '8' },
        ].map(s => (
          <View key={s.label} style={styles.statBox}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Language Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('profile.language')}</Text>
        <View style={styles.langWrapper}>
          <LanguageSwitcher />
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuCard}>
        {MENU_ITEMS.map((item, i) => (
          <React.Fragment key={item.key}>
            <TouchableOpacity style={styles.menuRow} activeOpacity={0.75}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{t(`profile.${item.key}`)}</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
            {i < MENU_ITEMS.length - 1 && <View style={styles.menuDivider} />}
          </React.Fragment>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.85}>
        <Text style={styles.logoutText}>🚪  {t('profile.logout')}</Text>
      </TouchableOpacity>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0F172A' },
  content: { padding: 20, paddingTop: 0 },
  header: { paddingTop: 60, paddingBottom: 20 },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#F1F5F9' },
  avatarCard: {
    backgroundColor: '#1E293B', borderRadius: 20, padding: 20,
    alignItems: 'center', marginBottom: 16, gap: 8,
  },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: '#4F8EF7', justifyContent: 'center', alignItems: 'center',
    marginBottom: 4,
    shadowColor: '#4F8EF7', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  avatarText: { fontSize: 26, fontWeight: '800', color: '#fff' },
  avatarInfo: { alignItems: 'center' },
  userName: { fontSize: 20, fontWeight: '700', color: '#F1F5F9' },
  userEmail: { fontSize: 13, color: '#64748B', marginTop: 2 },
  memberSince: { fontSize: 11, color: '#475569', marginTop: 4 },
  editBtn: {
    marginTop: 8, paddingHorizontal: 20, paddingVertical: 9,
    borderRadius: 20, borderWidth: 1, borderColor: '#4F8EF7',
  },
  editBtnText: { color: '#4F8EF7', fontWeight: '700', fontSize: 13 },
  statsRow: {
    flexDirection: 'row', gap: 10, marginBottom: 16,
  },
  statBox: {
    flex: 1, backgroundColor: '#1E293B', borderRadius: 16,
    padding: 14, alignItems: 'center',
  },
  statValue: { fontSize: 22, fontWeight: '800', color: '#4F8EF7' },
  statLabel: { fontSize: 11, color: '#64748B', marginTop: 4, fontWeight: '600' },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 13, color: '#64748B', fontWeight: '700', marginBottom: 10, letterSpacing: 0.8, textTransform: 'uppercase' },
  langWrapper: { alignItems: 'flex-start' },
  menuCard: { backgroundColor: '#1E293B', borderRadius: 18, marginBottom: 16, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', padding: 18, gap: 14 },
  menuIcon: { fontSize: 20, width: 28 },
  menuLabel: { flex: 1, fontSize: 15, color: '#F1F5F9', fontWeight: '600' },
  menuArrow: { fontSize: 22, color: '#475569', fontWeight: '300' },
  menuDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', marginHorizontal: 18 },
  logoutBtn: {
    backgroundColor: 'rgba(239,68,68,0.12)', borderRadius: 18,
    paddingVertical: 16, alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(239,68,68,0.25)',
  },
  logoutText: { color: '#EF4444', fontSize: 16, fontWeight: '700' },
});
