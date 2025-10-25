import React from 'react';
import { View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { addPet, getPetById, updatePet, Pet } from '../services/petStore';
import { theme } from '../theme/theme';
import { Header, Input, Button } from '../components/UI';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

type Param = { PetForm: { id?: string } };

export default function PetFormScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<RouteProp<Param, 'PetForm'>>();
  const editingId = route.params?.id;

  const [name, setName] = React.useState('');
  const [species, setSpecies] = React.useState('');
  const [birthday, setBirthday] = React.useState('');
  const [notes, setNotes] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      if (!editingId) return;
      const pet = await getPetById(editingId);
      if (pet) {
        setName(pet.name);
        setSpecies(pet.species);
        setBirthday(pet.birthday ?? '');
        setNotes(pet.notes ?? '');
      }
    })();
  }, [editingId]);

  function validate() {
    if (!name.trim()) { alert('Informe o nome do pet'); return false; }
    if (!species.trim()) { alert('Informe a espécie'); return false; }
    return true;
  }

  async function onSave() {
    if (!validate()) return;
    setLoading(true);
    try {
      if (editingId) {
        const current: Pet | undefined = await getPetById(editingId);
        if (!current) throw new Error('Pet não encontrado');
        await updatePet({
          ...current,
          name: name.trim(),
          species: species.trim(),
          birthday: birthday.trim() || undefined,
          notes: notes.trim() || undefined,
          updatedAt: new Date().toISOString(),
        });
      } else {
        await addPet({
          name: name.trim(),
          species: species.trim(),
          birthday: birthday.trim() || undefined,
          notes: notes.trim() || undefined,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        } as any);
      }
      nav.goBack();
    } catch (e: any) {
      alert(e?.message ?? 'Não foi possível salvar');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <Header title={editingId ? 'Editar Pet' : 'Novo Pet'} onBack={() => nav.goBack()} />
      <View style={{ padding: theme.spacing(2) }}>
        <Input label="Nome do pet" value={name} onChangeText={setName} placeholder="Ex.: Luna" />
        <Input label="Espécie" value={species} onChangeText={setSpecies} placeholder="Ex.: cachorro, gato" />
        <Input label="Aniversário (AAAA-MM-DD)" value={birthday} onChangeText={setBirthday} placeholder="opcional" />
        <Input label="Observações" value={notes} onChangeText={setNotes} placeholder="Alergias, ração, etc." />

        <Button
          title={editingId ? (loading ? 'Salvando…' : 'Salvar') : (loading ? 'Adicionando…' : 'Adicionar')}
          onPress={onSave}
          icon={<Icon name="content-save" size={18} color="#fff" />}
          style={{ marginTop: theme.spacing(1) }}
        />
      </View>
    </View>
  );
}
