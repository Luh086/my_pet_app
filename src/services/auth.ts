import * as SecureStore from 'expo-secure-store';
import { validateCredentials } from './userStore';

const TOKEN_KEY = 'auth_token';

export type LoginResult =
  | { ok: true; token: string }
  | { ok: false; message: string };

export async function loginWithEmail(
  email: string,
  password: string,
  opts: { remember: boolean } = { remember: true }
): Promise<LoginResult> {
  const user = await validateCredentials(email, password);
  await new Promise(r => setTimeout(r, 400)); // delay leve p/ UX

  if (!user) return { ok: false, message: 'Credenciais inválidas' };

  // token local simples; apenas para teste
  const token = `local.${user.email}.token`;
  if (opts.remember) {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  }
  return { ok: true, token };
}

export async function logout(): Promise<void> {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function getToken(): Promise<string | null> {
  return SecureStore.getItemAsync(TOKEN_KEY);
}
