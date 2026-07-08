import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Button({ title, onPress, style }) {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: '#4A90E2', padding: 14, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginVertical: 8 },
  text: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});