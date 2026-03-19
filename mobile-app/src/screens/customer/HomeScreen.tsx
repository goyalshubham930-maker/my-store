import React, { useEffect } from 'react';
import { FlatList, Text, TextInput } from 'react-native';
import ScreenContainer from '@/components/ScreenContainer';
import SectionTitle from '@/components/SectionTitle';
import ProductCard from '@/components/ProductCard';
import { fetchHomeData } from '@/redux/slices/productSlice';
import { addItem } from '@/redux/slices/cartSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';

export default function HomeScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { categories, products } = useAppSelector((s) => s.products);

  useEffect(() => { dispatch(fetchHomeData()); }, [dispatch]);

  return (
    <ScreenContainer>
      <SectionTitle title="QuickKart" />
      <TextInput placeholder="Search products" style={{ backgroundColor: '#fff', padding: 12, borderRadius: 10 }} />
      <Text>Hero Banner: Fast 10-min delivery</Text>
      <SectionTitle title="Categories" />
      <Text>{categories.map((c) => c.name).join(' • ')}</Text>
      <SectionTitle title="Featured Products" />
      <FlatList
        horizontal
        data={products.slice(0, 10)}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
            onAdd={() => dispatch(addItem(item))}
          />
        )}
      />
    </ScreenContainer>
  );
}
