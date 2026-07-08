import React, { useState, useEffect } from 'react';
import { View, FlatList, ActivityIndicator, Text, StyleSheet } from 'react-native';
import Input from '../components/Input';
import ProductCard from '../components/ProductCard';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      if (response.ok) {
        setProducts(data.products);
        setFilteredProducts(data.products);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Mekanisme Search & Filter Efisien (State & Hooks)
  useEffect(() => {
    const filtered = products.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [search, products]);

  if (loading) {
    return (
      <View style={styles.center}><ActivityIndicator size="large" color="#4A90E2" /><Text style={styles.statusText}>Memuat Produk...</Text></View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}><Text style={styles.errorText}>Gagal mengambil data produk.</Text><Button title="Coba Lagi" onPress={fetchProducts} /></View>
    );
  }

  return (
    <View style={styles.container}>
      <Input placeholder="Cari produk atau kategori (cth: beauty)..." value={search} onChangeText={setSearch} />
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => navigation.navigate('Detail Produk', { id: item.id })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Produk tidak ditemukan</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#F5F7FA' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  statusText: { marginTop: 10, color: '#666' },
  errorText: { color: '#ff4d4d', marginBottom: 10, fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888', fontSize: 16 }
});