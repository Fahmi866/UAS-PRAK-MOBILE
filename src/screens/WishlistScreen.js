import React, { useContext } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function WishlistScreen({ navigation }) {
  const { wishlist } = useContext(AppContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => navigation.navigate('Detail Produk', { id: item.id })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Wishlist kamu masih kosong.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#F5F7FA' },
  empty: { textAlign: 'center', marginTop: 40, color: '#888', fontSize: 16 }
});