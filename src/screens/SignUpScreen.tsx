import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { theme } from '../theme/theme';
import { useNavigation } from '@react-navigation/native';
import { addUser } from '../services/userStore';
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2, 9);


export default function SignUpScreen() {
  const nav = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function onSignUp() {
    const emailTrim = email.trim();
    if (!/\S+@\S+\.\S+/.test(emailTrim)) {
      Alert.alert('Atenção', 'Informe um e-mail válido');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Atenção', 'A senha deve ter ao menos 6 caracteres');
      return;
    }

    try {
      await addUser({
        id: generateId(),
        email: emailTrim.toLowerCase(),
        password,
        createdAt: new Date().toISOString(),
        });

      Alert.alert('Conta criada!', 'Você já pode fazer login.');
      nav.goBack();
    } catch (e: any) {
      Alert.alert('Erro', e?.message ?? 'Não foi possível criar a conta.');
    }
  }

  return (
    <View style={{ flex: 1, padding: theme.spacing(3), justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: '700', marginBottom: theme.spacing(2) }}>Criar conta</Text>

      <Text>E-mail</Text>
      <TextInput
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="voce@email.com"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: theme.radius, padding: 12, marginBottom: theme.spacing(2) }}
      />

      <Text>Senha</Text>
      <TextInput
        placeholder="••••••"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: theme.radius, padding: 12, marginBottom: theme.spacing(2) }}
      />

      <TouchableOpacity
        onPress={onSignUp}
        style={{ backgroundColor: theme.colors.primary, padding: 14, borderRadius: theme.radius, alignItems: 'center' }}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );
}
