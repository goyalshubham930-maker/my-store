import React from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { login } from '@/redux/slices/authSlice';

export default function LoginScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.auth);
  const { control, handleSubmit } = useForm({ defaultValues: { email: 'customer@quickkart.com', password: 'Customer@123' } });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Controller control={control} name="email" render={({ field: { value, onChange } }) => <TextInput style={styles.input} autoCapitalize="none" placeholder="Email" value={value} onChangeText={onChange} />} />
      <Controller control={control} name="password" render={({ field: { value, onChange } }) => <TextInput style={styles.input} secureTextEntry placeholder="Password" value={value} onChangeText={onChange} />} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title={loading ? 'Logging in...' : 'Login'} onPress={handleSubmit((values) => dispatch(login(values)))} />
      <Button title="Create account" onPress={() => navigation.navigate('Signup')} />
      <Button title="Forgot password" onPress={() => navigation.navigate('ForgotPassword')} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 12 },
  error: { color: '#ef4444' }
});
