import React from 'react';
import { View, Text, FlatList, Alert, RefreshControl, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { listPets, deletePet, Pet } from '../services/petStore';
import { theme } from '../theme/theme';
import { Header, Card } from '../components/UI';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

export default function PetsListScreen() {
  const nav = useNavigation<any>();
  const [pets, setPets] = React.useState<Pet[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  async function load() {
    setLoading(true);
    const data = await listPets();
    setPets(data);
    setLoading(false);
  }

  React.useEffect(() => {
    const unsub = nav.addListener('focus', load);
    return unsub;
  }, [nav]);

  async function onDelete(id: string) {
    Alert.alert('Excluir pet', 'Tem certeza que deseja excluir este pet?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deletePet(id);
          load();
        },
      },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <Header title="Meus Pets" onBack={() => nav.goBack()} />

      <View style={{ padding: theme.spacing(2), flex: 1 }}>
        <FlatList
          data={pets}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={async () => {
                setRefreshing(true);
                await load();
                setRefreshing(false);
              }}
              tintColor={theme.colors.text}
            />
          }
          ListEmptyComponent={
            loading ? (
              <Text style={{ color: theme.colors.muted }}>Carregando…</Text>
            ) : (
              <Text style={{ color: theme.colors.muted }}>
                Nenhum pet cadastrado. Toque em “+” para adicionar.
              </Text>
            )
          }
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          renderItem={({ item }) => (
            <Card onPress={() => nav.navigate('PetForm', { id: item.id })}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flex: 1, paddingRight: 12 }}>
                  <Text style={{ color: theme.colors.text, fontWeight: '800', fontSize: 16 }}>{item.name}</Text>
                  <Text style={{ color: theme.colors.muted, marginTop: 4 }}>{item.species}</Text>
                  {!!item.birthday && (
                    <Text style={{ color: theme.colors.muted, marginTop: 4 }}>Aniversário: {item.birthday}</Text>
                  )}
                </View>

                <Pressable onPress={() => onDelete(item.id)} style={{ padding: 8 }}>
                  <Icon name="trash-can-outline" size={22} color="#fca5a5" />
                </Pressable>
              </View>

              {!!item.notes && (
                <Text style={{ color: theme.colors.muted, marginTop: 8 }} numberOfLines={2}>
                  {item.notes}
                </Text>
              )}
            </Card>
          )}
        />
      </View>

      {/* FAB: adicionar novo pet */}
      <Pressable
        onPress={() => nav.navigate('PetForm')}
        style={({ pressed }) => [
          {
            position: 'absolute',
            right: 18,
            bottom: 24,
            backgroundColor: theme.colors.primary,
            width: 56,
            height: 56,
            borderRadius: 28,
            alignItems: 'center',
            justifyContent: 'center',
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
          theme.shadow,
        ]}
      >
        <Icon name="plus" size={26} color="#fff" />
      </Pressable>
    </View>
  );
}
