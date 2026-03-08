import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { saveProduct, watchProducts } from '../services/firebase';
import type { Product } from '../types';

const defaultProduct: Product = {
  id: '',
  title: '',
  category: '',
  price: 0,
  image: '',
  description: '',
  sellerId: 'mobile-seller',
  stock: 1,
  rating: 4,
};

export default function Home() {
  const [mode, setMode] = useState<'user' | 'seller'>('user');
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState(defaultProduct);

  useEffect(() => {
    const unsubscribe = watchProducts(setProducts);
    return () => unsubscribe();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>ShopKart Mobile</Text>
      <View style={styles.row}>
        <Pressable style={[styles.tab, mode === 'user' && styles.tabActive]} onPress={() => setMode('user')}>
          <Text style={styles.tabText}>User View</Text>
        </Pressable>
        <Pressable style={[styles.tab, mode === 'seller' && styles.tabActive]} onPress={() => setMode('seller')}>
          <Text style={styles.tabText}>Seller View</Text>
        </Pressable>
      </View>

      {mode === 'user' ? (
        <View style={{ gap: 10 }}>
          {products.map((product) => (
            <View key={product.id} style={styles.card}>
              <Text style={styles.title}>{product.title}</Text>
              <Text>{product.description}</Text>
              <Text style={styles.price}>₹{product.price}</Text>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.title}>Add / Edit Product</Text>
          {['id', 'title', 'category', 'image', 'description', 'sellerId'].map((field) => (
            <TextInput
              key={field}
              placeholder={field}
              value={String(form[field as keyof Product])}
              onChangeText={(value) => setForm({ ...form, [field]: value })}
              style={styles.input}
            />
          ))}
          <TextInput placeholder="price" keyboardType="numeric" value={String(form.price)} onChangeText={(value) => setForm({ ...form, price: Number(value) })} style={styles.input} />
          <Pressable
            style={styles.saveBtn}
            onPress={async () => {
              await saveProduct({ ...form, id: form.id || `m-${Date.now()}` });
              setForm(defaultProduct);
            }}
          >
            <Text style={styles.tabText}>Save Product</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingTop: 50, gap: 12, backgroundColor: '#f2f4f8' },
  heading: { fontSize: 26, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 8 },
  tab: { backgroundColor: '#94a3b8', padding: 10, borderRadius: 8, flex: 1 },
  tabActive: { backgroundColor: '#1565d8' },
  tabText: { color: 'white', textAlign: 'center', fontWeight: '700' },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 12, gap: 8 },
  title: { fontWeight: '700', fontSize: 16 },
  price: { fontWeight: '700', color: '#1565d8' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 8 },
  saveBtn: { backgroundColor: '#1565d8', padding: 12, borderRadius: 8 },
});
