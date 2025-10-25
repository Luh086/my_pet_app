import AsyncStorage from '@react-native-async-storage/async-storage';

export type Pet = {
  id: string;
  name: string;
  species: string;   
  birthday?: string; // ISO opcional: "2025-10-25"
  notes?: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
};

const PETS_KEY = 'pets_v1';

// gerador simples de id (evita uuid/crypto)
const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);

async function loadPets(): Promise<Pet[]> {
  const raw = await AsyncStorage.getItem(PETS_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw) as Pet[]; } catch { return []; }
}

async function savePets(pets: Pet[]): Promise<void> {
  await AsyncStorage.setItem(PETS_KEY, JSON.stringify(pets));
}

export async function listPets(): Promise<Pet[]> {
  const pets = await loadPets();
  return pets.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getPetById(id: string): Promise<Pet | undefined> {
  const pets = await loadPets();
  return pets.find(p => p.id === id);
}

export async function addPet(data: Omit<Pet, 'id' | 'createdAt' | 'updatedAt'>): Promise<Pet> {
  const pets = await loadPets();
  const now = new Date().toISOString();
  const pet: Pet = { ...data, id: genId(), createdAt: now, updatedAt: now };
  pets.push(pet);
  await savePets(pets);
  return pet;
}

export async function updatePet(pet: Pet): Promise<void> {
  const pets = await loadPets();
  const idx = pets.findIndex(p => p.id === pet.id);
  if (idx === -1) throw new Error('Pet não encontrado');
  pets[idx] = { ...pet, updatedAt: new Date().toISOString() };
  await savePets(pets);
}

export async function deletePet(id: string): Promise<void> {
  const pets = await loadPets();
  await savePets(pets.filter(p => p.id !== id));
}
