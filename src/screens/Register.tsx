import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { colors, spacing } from '../theme/theme';
import { createPlayer, listenClubs, createClub } from '../services/db';
import { ensureAuth } from '../services/auth';

export default function Register() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [avatar, setAvatar] = useState<string | undefined>();
  const [clubs, setClubs] = useState<{id:string;name:string}[]>([]);
  const [club, setClub] = useState<string | undefined>();

  useEffect(() => {
    ensureAuth();
    const unsub = listenClubs(setClubs);
    return () => unsub();
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, quality: 0.7 });
    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  const onCreateClub = async () => {
    const name = prompt('Club name?');
    if (name) {
      const id = await createClub(name);
      setClub(id);
    }
  };

  const onSave = async () => {
    if (!name || !age) return alert('Please fill name and age');
    const id = await createPlayer({ name, age: Number(age), avatarUrl: avatar, clubId: club, isChild: true });
    alert('Player saved with id ' + id);
    setName(''); setAge(''); setAvatar(undefined); setClub(undefined);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register Player</Text>
      <TouchableOpacity style={styles.avatar} onPress={pickImage}>
        {avatar ? <Image source={{ uri: avatar }} style={{ width: 96, height: 96, borderRadius: 48 }} /> : <Text>Pick Avatar</Text>}
      </TouchableOpacity>
      <TextInput placeholder="Name" style={styles.input} value={name} onChangeText={setName} />
      <TextInput placeholder="Age" style={styles.input} keyboardType="numeric" value={age} onChangeText={setAge} />
      <View style={{ height: spacing(2) }} />
      <TouchableOpacity style={styles.btn} onPress={onCreateClub}><Text style={styles.btnText}>Create / Select Club</Text></TouchableOpacity>
      <TouchableOpacity style={styles.btnPrimary} onPress={onSave}><Text style={styles.btnText}>Save</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing(2)},
  title: { fontSize: 24, fontWeight: '800', marginBottom: spacing(2) },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center', marginBottom: spacing(2)},
  input: { backgroundColor: 'white', padding: spacing(2), borderRadius: 12, marginBottom: spacing(1) },
  btn: { backgroundColor: colors.mute, padding: spacing(2), borderRadius: 12, alignItems: 'center', marginBottom: spacing(1)},
  btnPrimary: { backgroundColor: colors.primary, padding: spacing(2), borderRadius: 12, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: '700' },
});
