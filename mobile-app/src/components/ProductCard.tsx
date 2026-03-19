import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Product } from '@/types';
import { colors } from '@/constants/theme';

export default function ProductCard({ product, onPress, onAdd }: { product: Product; onPress?: () => void; onAdd?: () => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text numberOfLines={1} style={styles.name}>{product.name}</Text>
      <Text style={styles.meta}>{product.brand} • {product.unit}</Text>
      <View style={styles.row}>
        <Text style={styles.price}>₹{product.sellingPrice}</Text>
        <TouchableOpacity onPress={onAdd}><Text style={styles.add}>ADD</Text></TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 14, padding: 10, width: 170 },
  image: { width: '100%', height: 110, borderRadius: 12, backgroundColor: '#E2E8F0' },
  name: { marginTop: 8, fontWeight: '600', color: colors.text },
  meta: { color: colors.muted, fontSize: 12 },
  row: { marginTop: 6, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontWeight: '700' },
  add: { color: colors.primary, fontWeight: '700' }
});
