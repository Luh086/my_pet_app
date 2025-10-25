import React, { useState } from 'react';
import { View, Text, Alert, Pressable } from 'react-native';
import { theme } from '../theme/theme';
import { loginWithEmail } from '../services/auth';
import { useNavigation } from '@react-navigation/native';
import { Header, Button, Input } from '../components/UI';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

export default function LoginScreen() {
  const nav = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  function validate() {
    const e: typeof errors = {};
    const emailRe = /\S+@\S+\.\S+/;
    if (!emailRe.test(email.trim())) e.email = 'Informe um e-mail válido';
    if (password.length < 6) e.password = 'A senha deve ter ao menos 6 caracteres';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit() {
    if (!validate()) return;
    setLoading(true);
    const res = await loginWithEmail(email, password, { remember });
    setLoading(false);

    if (!res.ok) {
      const msg = 'message' in res ? res.message : 'Falha ao entrar';
      Alert.alert('Erro', msg);
      return;
    }
    nav.reset({ index: 0, routes: [{ name: 'Home' }] });
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <Header title="Entrar" />
      <View style={{ padding: theme.spacing(2) }}>
        <Text style={[theme.typography.h2, { color: theme.colors.text, marginBottom: theme.spacing(3) }]}>
          My Pet App
        </Text>

        <Input
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          placeholder="voce@email.com"
          keyboardType="email-address"
          error={errors.email}
        />

        <Input
          label="Senha"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••"
          secureTextEntry={secure}
          error={errors.password}
          right={
            <Pressable onPress={() => setSecure(s => !s)} style={{ padding: 6 }}>
              <Icon name={secure ? 'eye-off-outline' : 'eye-outline'} size={22} color={theme.colors.muted} />
            </Pressable>
          }
        />

        <Pressable
          onPress={() => setRemember(r => !r)}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: theme.spacing(2) }}
        >
          <Icon name={remember ? 'checkbox-marked' : 'checkbox-blank-outline'} size={22} color={theme.colors.muted} />
          <Text style={{ color: theme.colors.muted }}>Lembrar-me</Text>
        </Pressable>

        <Button
          title={loading ? 'Entrando…' : 'Entrar'}
          onPress={onSubmit}
          icon={<Icon name="paw" size={18} color="#fff" />}
          style={{ marginBottom: theme.spacing(2), opacity: loading ? 0.8 : 1 }}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Pressable onPress={() => {/* nav.navigate('ForgotPassword') */}}>
            <Text style={{ color: theme.colors.muted }}>Esqueci minha senha</Text>
          </Pressable>
          <Pressable onPress={() => nav.navigate('SignUp')}>
            <Text style={{ color: theme.colors.muted }}>Criar conta</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
