import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';
import Button from '../components/Button';

export default function ProfileScreen() {
  const { user, setUser } = useContext(AppContext);

  return (
    <View style={styles.container}>
      <View style={styles.avatar}><Text style={styles.avatarText}>{user?.name[0]}</Text></View>
      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <Button title="Keluar Akun" onPress={() => setUser(null)} style={{ backgroundColor: '#ff4d4d', width: '100%', marginTop: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: '#F5F7FA' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#4A90E2', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  avatarText: { color: '#fff', fontSize: 36, fontWeight: 'bold' },
  name: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  email: { fontSize: 14, color: '#666', marginTop: 4 }
});