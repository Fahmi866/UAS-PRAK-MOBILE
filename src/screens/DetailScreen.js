import React, { useEffect, useState, useContext } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { AppContext } from '../context/AppContext';
import Button from '../components/Button';

export default function DetailScreen({ route }) {
  const { id } = route.params;
  const { wishlist, toggleWishlist } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#4A90E2" /></View>;

  const isFavorite = wishlist.some((item) => item.id === product.id);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text style={styles.category}>Kategori: {product.category}</Text>
        <Text style={styles.description}>{product.description}</Text>
        
        <Button 
          title={isFavorite ? "Hapus dari Wishlist" : "Tambah ke Wishlist"} 
          onPress={() => toggleWishlist(product)} 
          style={{ backgroundColor: isFavorite ? '#ff4d4d' : '#4A90E2' }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 300, backgroundColor: '#f9f9f9' },
  infoContainer: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  price: { fontSize: 22, fontWeight: 'bold', color: '#4A90E2', marginBottom: 12 },
  category: { fontSize: 14, color: '#888', marginBottom: 12, fontWeight: '500' },
  description: { fontSize: 16, color: '#666', lineHeight: 24, marginBottom: 20 },
});