import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView,
} from 'react-native';
import { useTranslation } from 'react-i18next';

const DEFAULT_DEST = { name: 'Pokhara', country: 'Nepal', emoji: '🏔️', price: '$320' };

function Counter({ label, value, onDec, onInc }) {
  return (
    <View style={styles.counterRow}>
      <Text style={styles.counterLabel}>{label}</Text>
      <View style={styles.counterControls}>
        <TouchableOpacity style={styles.counterBtn} onPress={onDec}>
          <Text style={styles.counterBtnText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.counterValue}>{value}</Text>
        <TouchableOpacity style={styles.counterBtn} onPress={onInc}>
          <Text style={styles.counterBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function BookingScreen({ destination = DEFAULT_DEST }) {
  const { t } = useTranslation();
  const [travelers, setTravelers] = useState(2);
  const [nights, setNights] = useState(3);
  const [confirmed, setConfirmed] = useState(false);

  const base = parseInt((destination.price || '$320').replace(/\D/g, ''), 10);
  const total = base * travelers * nights;

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => setConfirmed(false), 3000);
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('booking.title')}</Text>
      </View>

      {/* Destination Card */}
      <View style={styles.destCard}>
        <Text style={styles.destEmoji}>{destination.emoji}</Text>
        <View style={styles.destInfo}>
          <Text style={styles.destName}>{destination.name}</Text>
          <Text style={styles.destCountry}>{destination.country}</Text>
        </View>
        <Text style={styles.destPrice}>
          {destination.price}
          <Text style={styles.perNight}>/night</Text>
        </Text>
      </View>

      {/* Dates */}
      <View style={styles.dateRow}>
        <View style={styles.dateBox}>
          <Text style={styles.dateLabel}>{t('booking.checkIn')}</Text>
          <Text style={styles.dateValue}>Jun 15, 2025</Text>
        </View>
        <Text style={styles.dateSep}>→</Text>
        <View style={[styles.dateBox, styles.dateBoxRight]}>
          <Text style={styles.dateLabel}>{t('booking.checkOut')}</Text>
          <Text style={styles.dateValue}>Jun 18, 2025</Text>
        </View>
      </View>

      {/* Counters */}
      <View style={styles.countersCard}>
        <Counter
          label={t('booking.travelers')}
          value={travelers}
          onDec={() => setTravelers(v => Math.max(1, v - 1))}
          onInc={() => setTravelers(v => v + 1)}
        />
        <View style={styles.divider} />
        <Counter
          label={t('booking.nights')}
          value={nights}
          onDec={() => setNights(v => Math.max(1, v - 1))}
          onInc={() => setNights(v => v + 1)}
        />
      </View>

      {/* Total */}
      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>{t('booking.totalPrice')}</Text>
        <Text style={styles.totalValue}>${total.toLocaleString()}</Text>
      </View>

      {confirmed ? (
        <View style={styles.successBanner}>
          <Text style={styles.successIcon}>✅</Text>
          <View>
            <Text style={styles.successTitle}>{t('booking.success')}</Text>
            <Text style={styles.successMsg}>{t('booking.successMsg')}</Text>
          </View>
        </View>
      ) : (
        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm} activeOpacity={0.85}>
          <Text style={styles.confirmText}>{t('booking.confirm')}</Text>
        </TouchableOpacity>
      )}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0F172A' },
  content: { padding: 20, paddingTop: 0 },
  header: { paddingTop: 60, paddingBottom: 20 },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#F1F5F9' },
  destCard: {
    backgroundColor: '#1E293B', borderRadius: 18, padding: 18,
    flexDirection: 'row', alignItems: 'center', marginBottom: 16,
    borderLeftWidth: 4, borderLeftColor: '#4F8EF7',
  },
  destEmoji: { fontSize: 40, marginRight: 14 },
  destInfo: { flex: 1 },
  destName: { fontSize: 18, fontWeight: '700', color: '#F1F5F9' },
  destCountry: { fontSize: 13, color: '#64748B', marginTop: 2 },
  destPrice: { fontSize: 20, fontWeight: '800', color: '#4F8EF7' },
  perNight: { fontSize: 11, fontWeight: '400', color: '#64748B' },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 },
  dateBox: { flex: 1, backgroundColor: '#1E293B', borderRadius: 14, padding: 14 },
  dateBoxRight: { alignItems: 'flex-end' },
  dateLabel: { fontSize: 11, color: '#64748B', fontWeight: '600', marginBottom: 4 },
  dateValue: { fontSize: 14, fontWeight: '700', color: '#F1F5F9' },
  dateSep: { fontSize: 20, color: '#4F8EF7', fontWeight: '700' },
  countersCard: { backgroundColor: '#1E293B', borderRadius: 18, padding: 18, marginBottom: 16 },
  counterRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  counterLabel: { fontSize: 15, color: '#94A3B8', fontWeight: '600' },
  counterControls: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  counterBtn: {
    width: 36, height: 36, borderRadius: 12,
    backgroundColor: 'rgba(79,142,247,0.15)',
    justifyContent: 'center', alignItems: 'center',
  },
  counterBtnText: { fontSize: 20, color: '#4F8EF7', fontWeight: '700', lineHeight: 22 },
  counterValue: { fontSize: 18, fontWeight: '800', color: '#F1F5F9', minWidth: 28, textAlign: 'center' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 10 },
  totalCard: {
    backgroundColor: 'rgba(79,142,247,0.12)', borderRadius: 18, padding: 18,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(79,142,247,0.3)', marginBottom: 20,
  },
  totalLabel: { fontSize: 15, color: '#94A3B8', fontWeight: '600' },
  totalValue: { fontSize: 26, fontWeight: '800', color: '#4F8EF7' },
  confirmBtn: {
    backgroundColor: '#4F8EF7', borderRadius: 18, paddingVertical: 18, alignItems: 'center',
    shadowColor: '#4F8EF7', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,
  },
  confirmText: { color: '#fff', fontSize: 17, fontWeight: '800', letterSpacing: 0.4 },
  successBanner: {
    backgroundColor: 'rgba(79,194,160,0.15)', borderRadius: 18, padding: 18,
    flexDirection: 'row', alignItems: 'center', gap: 14,
    borderWidth: 1, borderColor: 'rgba(79,194,160,0.35)',
  },
  successIcon: { fontSize: 36 },
  successTitle: { fontSize: 16, fontWeight: '700', color: '#4FC2A0' },
  successMsg: { fontSize: 13, color: '#94A3B8', marginTop: 2 },
});
