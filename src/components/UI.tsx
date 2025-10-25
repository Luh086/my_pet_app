import React from 'react';
import { View, Text, TextInput, Pressable, ViewStyle, TextStyle } from 'react-native';
import { theme } from '../theme/theme';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

export function Header({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <View style={{ paddingHorizontal: theme.spacing(2), paddingVertical: theme.spacing(2), flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: theme.colors.bg }}>
      {onBack ? (
        <Pressable onPress={onBack} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: 8 })}>
          <Icon name="arrow-left" size={24} color={theme.colors.text} />
        </Pressable>
      ) : null}
      <Text style={[theme.typography.h1, { color: theme.colors.text }]}>{title}</Text>
    </View>
  );
}

export function Button({
  title,
  onPress,
  icon,
  variant = 'primary', // 'primary' | 'tonal' | 'danger'
  style,
}: {
  title: string;
  onPress: () => void;
  icon?: React.ReactNode;
  variant?: 'primary' | 'tonal' | 'danger';
  style?: ViewStyle;
}) {
  const bg = variant === 'primary'
    ? theme.colors.primary
    : variant === 'danger'
    ? '#b91c1c'
    : theme.colors.surface;

  const color = variant === 'tonal' ? theme.colors.text : '#fff';

  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: '#00000022' }}
      style={({ pressed }) => [
        {
          backgroundColor: bg,
          paddingVertical: 14,
          borderRadius: theme.radius,
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 8,
          opacity: pressed ? 0.9 : 1,
        },
        theme.shadow,
        style,
      ]}
    >
      {icon}
      <Text style={{ color, fontWeight: '800' }}>{title}</Text>
    </Pressable>
  );
}

export function Input({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  right,
  error,
  style,
  keyboardType,
}: {
  label?: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  right?: React.ReactNode;
  error?: string;
  style?: ViewStyle;
  keyboardType?: any;
}) {
  return (
    <View style={[{ marginBottom: theme.spacing(2) }, style]}>
      {!!label && (
        <Text style={[theme.typography.small, { color: theme.colors.muted, marginBottom: 6 }]}>{label}</Text>
      )}
      <View
        style={{
          borderWidth: 1,
          borderColor: error ? theme.colors.error : theme.colors.divider,
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
        }}
      >
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={theme.colors.muted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          style={{ flex: 1, color: theme.colors.text, paddingVertical: 12 }}
        />
        {right}
      </View>
      {!!error && <Text style={{ color: theme.colors.error, marginTop: 6 }}>{error}</Text>}
    </View>
  );
}

export function Card({ children, onPress }: { children: React.ReactNode; onPress?: () => void }) {
  const Comp: any = onPress ? Pressable : View;
  return (
    <Comp
      onPress={onPress}
      android_ripple={onPress ? { color: '#ffffff11' } : undefined}
      style={({ pressed }: any) => [
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.radius,
          padding: 14,
          borderWidth: 1,
          borderColor: theme.colors.divider,
          transform: [{ scale: pressed ? 0.99 : 1 }],
        },
        theme.shadow,
      ]}
    >
      {children}
    </Comp>
  );
}
