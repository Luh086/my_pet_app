import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getToken } from '../services/auth';
import { theme } from '../theme/theme';

export default function AuthGate() {
  const nav = useNavigation<any>();

  React.useEffect(() => {
    (async () => {
      const token = await getToken();
      setTimeout(() => {
        if (token) {
          nav.reset({ index: 0, routes: [{ name: 'Home' }] });
        } else {
          nav.reset({ index: 0, routes: [{ name: 'Login' }] });
        }
      }, 300);
    })();
  }, [nav]);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text style={{ color: theme.colors.muted }}>Carregando…</Text>
    </View>
  );
}
