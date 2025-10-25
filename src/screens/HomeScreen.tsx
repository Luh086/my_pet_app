import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';
import { logout, getToken } from '../services/auth';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const nav = useNavigation<any>();
  const [token, setToken] = React.useState<string | null>(null);

  React.useEffect(() => {
    getToken().then(setToken);
  }, []);

  async function handleLogout() {
    await logout();
    nav.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#fff',
        padding: theme.spacing(3),
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          fontSize: 22,
          fontWeight: '700',
          marginBottom: theme.spacing(2),
          color: theme.colors.primary,
        }}
      >
        Bem-vinda, Luh! 🐾
      </Text>

      <Text
        style={{
          color: theme.colors.muted,
          marginBottom: theme.spacing(3),
          fontSize: 14,
        }}
      >
        Token: {token ? token : '—'}
      </Text>

      {/* Botão para Meus Pets */}
      <TouchableOpacity
        onPress={() => nav.navigate('PetsList')}
        style={{
          backgroundColor: theme.colors.primary,
          padding: 14,
          borderRadius: theme.radius,
          alignItems: 'center',
          marginBottom: theme.spacing(2),
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>🐶 Meus Pets</Text>
      </TouchableOpacity>

      {/* Botão para sair */}
      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: '#ef4444',
          padding: 14,
          borderRadius: theme.radius,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}
