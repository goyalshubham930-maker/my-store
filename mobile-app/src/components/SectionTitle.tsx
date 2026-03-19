import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '@/constants/theme';

export default function SectionTitle({ title }: { title: string }) {
  return <Text style={styles.title}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: '700', color: colors.text }
});
