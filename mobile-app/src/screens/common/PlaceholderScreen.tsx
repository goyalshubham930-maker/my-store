import React from 'react';
import { Text } from 'react-native';
import ScreenContainer from '@/components/ScreenContainer';
import SectionTitle from '@/components/SectionTitle';

export default function PlaceholderScreen({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <ScreenContainer>
      <SectionTitle title={title} />
      <Text>{subtitle}</Text>
    </ScreenContainer>
  );
}
