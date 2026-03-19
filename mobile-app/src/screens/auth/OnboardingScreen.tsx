import React from 'react';
import { Button, Text } from 'react-native';
import ScreenContainer from '@/components/ScreenContainer';
import SectionTitle from '@/components/SectionTitle';

export default function OnboardingScreen({ navigation }: any) {
  return (
    <ScreenContainer>
      <SectionTitle title="Groceries in minutes" />
      <Text>Shop essentials from nearby stores and get fast doorstep delivery.</Text>
      <Button title="Get Started" onPress={() => navigation.navigate('Login')} />
    </ScreenContainer>
  );
}
